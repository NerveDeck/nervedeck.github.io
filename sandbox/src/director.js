// Drives the real overlay like a person would: a virtual pointer that glides between items and
// clicks, sent to the engine as ordinary pointer events. Used three ways:
//   - the website: the parent page sends postMessage commands, and visitors click for real;
//   - recordings: scripts/record.mjs runs a scene (scenes.js) under a fake clock;
//   - by hand: open /sandbox/overlay.html and call `kd.*` in the console.
import { sandbox, setOs, findItem, viewOf, handle, resetStates, lucideFile } from "./backend.js";
import { emit } from "./tauri/event.js";
import { SCENES } from "./scenes.js";

const params = new URLSearchParams(location.search);
const container = document.getElementById("kando-menu");
const post = (msg) => parent !== window && parent.postMessage({ ndSandbox: true, ...msg }, "*");

// ── the cursor people see in recordings (the real one is hidden there) ──
const CURSORS = {
  macos: `<svg viewBox="0 0 28 28" width="28" height="28"><path d="M8.2 4.9v17.8l4.3-4.1 2.6 6.1 3.1-1.3-2.6-6h5.9z" fill="#000" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  windows: `<svg viewBox="0 0 28 28" width="28" height="28"><path d="M6 3v19.5l4.8-4.7 3 7 2.9-1.2-3-6.9h6.6z" fill="#fff" stroke="#000" stroke-width="1.3" stroke-linejoin="round"/></svg>`,
  linux: `<svg viewBox="0 0 28 28" width="28" height="28"><path d="M6.5 3.5v19l4.6-4.4 2.9 6.6 2.8-1.2-2.9-6.5h6.3z" fill="#222" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
};
const cursor = document.createElement("div");
cursor.id = "nd-cursor";
cursor.style.cssText = "position:fixed;left:0;top:0;z-index:99;pointer-events:none;display:none;transform-origin:6px 4px;transition:scale .12s ease;will-change:transform";
document.body.appendChild(cursor);
const setCursorOs = () => (cursor.innerHTML = CURSORS[sandbox.os] ?? CURSORS.macos);
setCursorOs();

const pointer = { x: innerWidth / 2, y: innerHeight / 2 };
let showCursor = params.get("cursor") === "1";
const placeCursor = () => {
  cursor.style.display = showCursor ? "block" : "none";
  cursor.style.transform = `translate(${pointer.x - 6}px, ${pointer.y - 4}px)`;
};

const fire = (type, extra = {}) => {
  const e = new PointerEvent(type, {
    clientX: pointer.x, clientY: pointer.y, bubbles: true, cancelable: true,
    pointerId: 1, pointerType: "mouse", isPrimary: true, button: 0, buttons: type === "pointerup" ? 0 : 1, ...extra,
  });
  container.dispatchEvent(e);
};

// ── timing helpers (setTimeout / rAF, so a fake clock drives them in recordings) ──
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const frame = () => new Promise((r) => requestAnimationFrame(r));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** The on-screen center of a drawn item (a `.menu-node` is a zero-size anchor at its center). */
const center = (node) => {
  const r = node.getBoundingClientRect();
  return { x: r.left, y: r.top };
};
/** Items on the ring that is open right now: its children, and the way back. */
const ring = () => [...container.querySelectorAll(".menu-node.child, .menu-node.parent")];

/** The on-screen center of the item named `name` on the open ring. */
function itemPoint(name) {
  const node = ring().find((n) => n.dataset.name === name);
  return node ? center(node) : null;
}

/** The slider stop closest to `value` on the open slider ring. */
function stopPoint(value) {
  let best = null;
  for (const n of ring()) {
    const v = parseFloat(n.dataset.name);
    if (!Number.isFinite(v)) continue;
    const d = Math.abs(v - value);
    if (!best || d < best.d) best = { n, d };
  }
  return best ? center(best.n) : null;
}

/** Where a target points: an item name, `{ value }` for a slider stop, `{ x, y }` (0..1 = fraction of the window), or "center". */
function resolve(target) {
  if (target == null || target === "center") return { x: innerWidth / 2, y: innerHeight / 2 };
  if (typeof target === "string") return itemPoint(target);
  if (target.value != null) return stopPoint(target.value);
  const fx = target.x <= 1 && target.x >= 0 ? target.x * innerWidth : target.x;
  const fy = target.y <= 1 && target.y >= 0 ? target.y * innerHeight : target.y;
  return { x: fx + (target.dx ?? 0), y: fy + (target.dy ?? 0) };
}

let isOpen = false;
/** Bumped by every `run`: a newer script cancels an older one mid-move. */
let runGen = 0;
class Cancelled extends Error {}
let currentProfile = null;

export const kd = {
  sandbox,
  get pointer() { return { ...pointer }; },
  get isOpen() { return isOpen; },

  /** Open `profile` with the pointer at `at` (default: where the pointer is). */
  async open(profile = "desktop", at) {
    if (at) Object.assign(pointer, resolve(at));
    placeCursor();
    currentProfile = profile;
    isOpen = true;
    emit("overlay-open", { profile_id: profile, cursor_x: pointer.x, cursor_y: pointer.y });
    post({ kd: "opened", profile });
    await wait(60);
    fire("pointermove");
  },
  close() {
    emit("overlay-close", {});
    isOpen = false;
  },
  /** Glide the pointer to `target` over `ms`, as a hand would (eased, slight arc). */
  async move(target, ms = 420) {
    const to = resolve(target);
    if (!to) throw new Error(`overlay: no item ${JSON.stringify(target)}`);
    const from = { ...pointer };
    const t0 = performance.now();
    // A small perpendicular arc: hands don't move in straight lines.
    const dx = to.x - from.x, dy = to.y - from.y;
    const bend = Math.min(30, Math.hypot(dx, dy) * 0.12);
    const gen = runGen;
    for (;;) {
      await frame();
      if (gen !== runGen) throw new Cancelled();
      const t = Math.min(1, (performance.now() - t0) / ms);
      const k = ease(t);
      const arc = Math.sin(Math.PI * k) * bend;
      const len = Math.hypot(dx, dy) || 1;
      pointer.x = from.x + dx * k + (-dy / len) * arc;
      pointer.y = from.y + dy * k + (dx / len) * arc;
      placeCursor();
      fire("pointermove");
      if (t >= 1) break;
    }
  },
  async click() {
    cursor.style.scale = "0.86";
    fire("pointerdown");
    await wait(90);
    fire("pointerup");
    cursor.style.scale = "1";
    await wait(30);
  },
  /** Let go of a hold-mode trigger: runs the hovered item (a folder opens), or closes over the center. */
  async release() {
    emit("overlay-trigger-up", {});
    await wait(30);
  },
  /** Right click: back out of a folder, or close at the top ring. */
  async dismiss() {
    fire("pointerdown", { button: 2, buttons: 2 });
    fire("pointerup", { button: 2, buttons: 0 });
    await wait(30);
  },
  wait,
  cursor(on = true) {
    showCursor = on;
    placeCursor();
  },
  setPointer(at) {
    Object.assign(pointer, resolve(at));
    placeCursor();
  },
  /** Switch the overlay theme (and colour preset) the way the Settings window does. */
  async theme(theme, preset = null) {
    sandbox.theme = theme;
    sandbox.preset = preset;
    emit("settings-changed", JSON.parse(await handle("get_settings")));
    // The engine draws a new theme on the next open: re-show an open overlay in place.
    if (isOpen) {
      await wait(120);
      await kd.open(currentProfile ?? "desktop");
    }
  },
  os(os) {
    setOs(os);
    setCursorOs();
  },
  /** Run a list of steps: [["open", "discord", "center"], ["move", "Mute"], ["click"], ["wait", 500], …] */
  async run(steps) {
    const gen = ++runGen;
    try {
      for (const [op, ...args] of steps) {
        if (gen !== runGen) return;
        await kd[op](...args);
      }
    } catch (e) {
      if (!(e instanceof Cancelled)) throw e;
    }
  },
  async scene(name) {
    const s = SCENES[name];
    if (!s) throw new Error(`no scene ${name}`);
    if (s.os) kd.os(s.os);
    await kd.run(s.steps);
  },
  state(id) {
    const it = findItem(id);
    return it ? viewOf(it) : null;
  },
};

// ── scroll-scrubbed playback ──
// The website's story plays a timeline by scroll position, not by the clock: when the scroll stops,
// the pointer stops. A timeline is a list of steps like `run` takes, except that `move` and `wait`
// carry a length in timeline units instead of milliseconds, and clicks and releases take
// SCRUB_TAP units. `seek(t)` goes there: forward plays the steps in between (a move glides as far
// as the scroll says); back past a click or a release resets the sample state and replays silently.
const SCRUB_TAP = 0.2;
const scrub = {
  steps: [],
  starts: [],
  lens: [],
  /** Steps fully applied. */
  done: 0,
  /** Pointer where each step started (moves glide from there). */
  from: [],
  want: null,
  busy: false,
  silent: false,
  start: null,
};
const lenOf = ([op, , len]) => (op === "move" || op === "wait" ? (len ?? 1) : op === "click" || op === "release" ? SCRUB_TAP : 0);
const stateless = (op) => op === "move" || op === "wait" || op === "setPointer";

async function scrubReset() {
  if (isOpen) kd.close();
  resetStates();
  scrub.done = 0;
  scrub.from = [];
  if (scrub.start) Object.assign(pointer, resolve(scrub.start));
  placeCursor();
  await wait(60);
}

/** Wait (a few frames at most) for an item on the ring that is still animating in. */
async function settle(target) {
  for (let i = 0; i < 24; i++) {
    const p = resolve(target);
    if (p) return p;
    await frame();
  }
  return null;
}

async function applyStep(i) {
  const [op, ...args] = scrub.steps[i];
  scrub.from[i] ??= { ...pointer };
  if (op === "move") {
    const to = await settle(args[0]);
    if (to) Object.assign(pointer, to);
    placeCursor();
    fire("pointermove");
  } else if (op === "wait") {
    // nothing: time passing
  } else if (op === "open") {
    await kd.open(args[0], args[1]);
    await wait(scrub.silent ? 140 : 40);
  } else if (op === "click") {
    await kd.click();
    if (scrub.silent) await wait(220);
  } else if (op === "release") {
    await kd.release();
    if (scrub.silent) await wait(160);
  } else await kd[op](...args);
}

async function pump() {
  if (scrub.busy) return;
  scrub.busy = true;
  try {
    while (scrub.want != null) {
      const t = scrub.want;
      scrub.want = null;
      const { steps, starts, lens } = scrub;
      // Steps that end at or before t are done; the one t is inside of may be partly played.
      let k = 0;
      while (k < steps.length && starts[k] + lens[k] <= t) k++;
      if (k < scrub.done) {
        const undo = steps.slice(k, scrub.done).some(([op]) => !stateless(op));
        if (undo) {
          await scrubReset();
          scrub.silent = true;
        } else scrub.done = k;
      }
      while (scrub.done < k) {
        await applyStep(scrub.done);
        scrub.done++;
        if (scrub.want != null && scrub.want < t) break; // reversed meanwhile
      }
      scrub.silent = false;
      if (scrub.done < k) continue;
      // Partway through a move: as far along as the scroll is.
      const cur = steps[k];
      if (cur && cur[0] === "move" && t > starts[k]) {
        scrub.from[k] ??= { ...pointer };
        const to = resolve(cur[1]);
        if (to) {
          const f = ease(Math.min(1, (t - starts[k]) / lens[k]));
          const a = scrub.from[k];
          const dx = to.x - a.x, dy = to.y - a.y;
          const len = Math.hypot(dx, dy) || 1;
          const arc = Math.sin(Math.PI * f) * Math.min(30, len * 0.12);
          pointer.x = a.x + dx * f + (-dy / len) * arc;
          pointer.y = a.y + dy * f + (dx / len) * arc;
          placeCursor();
          fire("pointermove");
        }
      } else if (cur && scrub.from[k] && t <= starts[k]) {
        // Scrolled back to the start of a move: the pointer goes back with it.
        Object.assign(pointer, scrub.from[k]);
        placeCursor();
        fire("pointermove");
      }
      await frame();
    }
  } finally {
    scrub.busy = false;
  }
}

Object.assign(kd, {
  /** Load a scroll timeline (see above); `start` is where the pointer rests before it. Returns its length. */
  async timeline(steps, start = { x: 0.5, y: 0.55 }) {
    runGen++;
    scrub.steps = steps;
    scrub.lens = steps.map(lenOf);
    scrub.starts = [];
    let acc = 0;
    for (const l of scrub.lens) {
      scrub.starts.push(acc);
      acc += l;
    }
    scrub.start = start;
    await scrubReset();
    return acc;
  },
  seek(t) {
    scrub.want = t;
    pump();
  },
});
window.kd = kd;

// ── where to look ──
// With ?cam=1 the page gets the pointer and the middle of the open ring (fractions of the frame),
// and whether the pointer is on an item, whenever any of it changes, so a camera on the page can follow the overlay as rings open.
if (params.get("cam") === "1") {
  let last = "";
  const tick = () => {
    requestAnimationFrame(tick);
    const hub = isOpen ? container.querySelector(".menu-node.active") : null;
    const c = hub ? center(hub) : null;
    const r = (v) => Math.round(v * 1e4) / 1e4;
    // `on`: the pointer rests on an item of the ring (not the hub, not the way back).
    const on = isOpen && !!container.querySelector(".menu-node.child.hovered");
    const msg = { px: r(pointer.x / innerWidth), py: r(pointer.y / innerHeight), cx: c ? r(c.x / innerWidth) : null, cy: c ? r(c.y / innerHeight) : null, open: isOpen, on };
    const key = JSON.stringify(msg);
    if (key === last) return;
    last = key;
    post({ kd: "cam", ...msg });
  };
  tick();
}

// ── backend events → the page ──
sandbox.onExecute = ({ item, value, state, view }) =>
  !scrub.silent && post({ kd: "executed", id: item.id, label: view.label, name: item.label, icon: view.icon, note: item.note ?? "", value, state, profile: currentProfile });
sandbox.onClose = () => {
  isOpen = false;
  post({ kd: "closed" });
  if (persist) setTimeout(() => !isOpen && kd.open(currentProfile ?? "desktop", "center"), 900);
};

// ── the website: commands from the parent page, and real visitors ──
const persist = params.get("persist") === "1";
const interactive = params.get("interactive") !== "0";

addEventListener("message", async (e) => {
  const m = e.data;
  if (!m || !m.ndHost) return;
  try {
    // A profile of the page's own (a registry profile on the website): kept beside the samples.
    if (m.cmd === "profile") {
      sandbox.profiles[m.profile.id] = m.profile;
      // Its icons now, so the ring has them the moment it opens.
      const refs = new Set([m.profile.icon]);
      const walk = (items = []) => items.forEach((it) => { refs.add(it.icon); (it.kind?.states ?? []).forEach((s) => refs.add(s.icon)); walk(it.kind?.items); });
      walk(m.profile.items);
      await Promise.all([...refs].filter((r) => typeof r === "string").map(lucideFile));
    }
    else if (m.cmd === "open") await kd.open(m.profile, m.at ?? "center");
    else if (m.cmd === "close") kd.close();
    else if (m.cmd === "theme") await kd.theme(m.theme, m.preset ?? null);
    else if (m.cmd === "os") kd.os(m.os);
    else if (m.cmd === "scene") await kd.scene(m.scene);
    else if (m.cmd === "run") await kd.run(m.steps);
    else if (m.cmd === "cursor") kd.cursor(m.on);
    else if (m.cmd === "timeline") await kd.timeline(m.steps, m.start);
    else if (m.cmd === "seek") return kd.seek(m.t);
    else if (m.cmd === "reset") await scrubReset();
    post({ kd: "done", cmd: m.cmd, token: m.token });
  } catch (err) {
    post({ kd: "error", cmd: m.cmd, message: String(err), token: m.token });
  }
});

// A visitor's click on empty space opens the overlay there, as the hotkey would.
if (interactive) {
  addEventListener("pointerdown", (e) => {
    if (!e.isTrusted) return;
    runGen++; // a visitor takes over from any demo
    kd.cursor(false);
    if (isOpen) return;
    Object.assign(pointer, { x: e.clientX, y: e.clientY });
    post({ kd: "visitor" });
    kd.open(currentProfile ?? params.get("profile") ?? "desktop");
  }, true);
  addEventListener("pointermove", (e) => {
    if (e.isTrusted) Object.assign(pointer, { x: e.clientX, y: e.clientY });
  }, true);
}

let readyOnce = false;
sandbox.onReady = () => {
  if (readyOnce) return;
  readyOnce = true;
  document.body.dataset.ready = "1";
  post({ kd: "ready" });
  const start = params.get("open");
  if (start) kd.open(start, "center");
};
