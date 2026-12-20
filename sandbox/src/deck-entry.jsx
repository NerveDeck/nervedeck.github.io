// The app's deck surface (NerveDeck/app/src/components/DeckSurface.jsx) on sample
// slices, as the phone remote and the desktop deck show it. A virtual finger taps cells for
// recordings and the website; visitors can tap for real.
//
// URL: deck.html?layout=phone|tablet|wide&appearance=dark|light&finger=1&reveal=<n>
// (wide: a phone on its side, 8 × 4)
import { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { DeckSurface } from "@/components/DeckSurface";
import { loadIconsForRefs, setIconReadyCallback } from "@/lib/icons";
import { resolveSliceView } from "@/lib/actions";
import { DECK_COLS } from "@/lib/deck";
import { sandbox, runItem, setState } from "./backend.js";
import { ICONS } from "./icons.generated.js";
import { listen } from "./tauri/event.js";
import { deckSlices } from "./profiles.js";
import "./deck.css";

const params = new URLSearchParams(location.search);
const LAYOUT = ["tablet", "wide"].includes(params.get("layout")) ? params.get("layout") : "phone";
const COLS = LAYOUT === "phone" ? 4 : 8;
const ROWS = LAYOUT === "phone" ? 6 : LAYOUT === "wide" ? 4 : 8;
document.documentElement.setAttribute("data-theme", params.get("appearance") === "light" ? "light" : "dark");
const post = (msg) => parent !== window && parent.postMessage({ ndSandbox: true, ...msg }, "*");

const SOURCE = deckSlices(LAYOUT); // reading order, null = empty cell, { span } = covered by the slider before it
/** Where reading-order cell `i` is stored: slices are stored 8 to a row whatever the visible size. */
const slot = (i) => Math.floor(i / COLS) * DECK_COLS + (i % COLS);
/** The real cells (not spans) in reading order, with their source index. */
const ITEMS = SOURCE.map((s, i) => ({ s, i })).filter(({ s }) => s && !s.span);

// How many cells are showing (the website starts the deck empty and fills it as cells land).
let shown = params.get("reveal") != null ? Number(params.get("reveal")) : Infinity;
const isShown = (s) => ITEMS.findIndex((x) => x.s === s) < shown;

function placed(views) {
  const out = Array.from({ length: DECK_COLS * ROWS }, (_, i) => ({ id: `empty-${i}`, kind: { type: "empty" } }));
  let owner = null;
  views.forEach((s, i) => {
    if (!s) return;
    if (s.span) {
      if (owner) out[slot(i)] = { id: `span-${i}`, kind: { type: "slider_span", owner } };
      return;
    }
    owner = s.kind?.type === "slider" ? s.id : null;
    out[slot(i)] = s;
  });
  return out;
}

const live = () =>
  SOURCE.map((s) => {
    if (!s || s.span) return s;
    if (!isShown(s)) return null;
    if (s.kind?.type === "slider") return { ...s, value: sandbox.states[s.id]?.state ?? 50 };
    const v = resolveSliceView(s, sandbox.states[s.id]);
    return { ...s, icon: v.icon, label: v.label };
  });

/** Each cell's box in the frame (sliders: the whole run of cells), for the page to line things up with. */
function rects() {
  return ITEMS.map(({ s, i }) => {
    const len = s.kind?.span?.length ?? 1;
    let box = null;
    for (let k = 0; k < len; k++) {
      const el = document.querySelector(`[data-cell-idx="${slot(i + k)}"]`);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      box = box
        ? { l: Math.min(box.l, r.left), t: Math.min(box.t, r.top), r: Math.max(box.r, r.right), b: Math.max(box.b, r.bottom) }
        : { l: r.left, t: r.top, r: r.right, b: r.bottom };
    }
    return box && { id: s.id, label: s.label, svg: ICONS[s.icon]?.svg ?? "", brand: s.icon?.startsWith("brand/"), slider: s.kind?.type === "slider", x: box.l, y: box.t, w: box.r - box.l, h: box.b - box.t };
  }).filter(Boolean);
}

// ── the finger ──
const finger = document.createElement("div");
finger.style.cssText =
  "position:fixed;left:0;top:0;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;" +
  "background:radial-gradient(circle, rgba(255,255,255,.55), rgba(255,255,255,.18) 60%, transparent 70%);" +
  "box-shadow:0 0 0 1.5px rgba(255,255,255,.35);pointer-events:none;z-index:9;opacity:0;" +
  "transition:opacity .18s ease, scale .14s ease;scale:1";
document.body.appendChild(finger);
const showFinger = params.get("finger") === "1";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const frame = () => new Promise((r) => requestAnimationFrame(r));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const pos = { x: innerWidth / 2, y: innerHeight * 0.8 };

function cellFor(label) {
  const at = ITEMS.find(({ s }) => s.label === label || s.id === label);
  const box = at && document.querySelector(`[data-cell-idx="${slot(at.i)}"]`);
  return box?.querySelector(".deck-mica-cell") ?? box ?? null;
}

async function glide(to, ms) {
  if (showFinger) finger.style.opacity = "1";
  const from = { ...pos };
  const t0 = performance.now();
  for (;;) {
    await frame();
    const t = Math.min(1, (performance.now() - t0) / ms);
    const k = ease(t);
    pos.x = from.x + (to.x - from.x) * k;
    pos.y = from.y + (to.y - from.y) * k;
    finger.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
    if (t >= 1) break;
  }
}

export const deck = {
  /** Drag slider `id` to `to` (its units) over `ms`. */
  async slide(id, to, ms = 900) {
    const at = ITEMS.find(({ s }) => s.id === id);
    const el = at && document.querySelector(`[data-cell-idx="${slot(at.i)}"]`);
    if (!el) throw new Error(`deck: no slider ${id}`);
    const { min = 0, max = 100 } = at.s.kind;
    const r = el.getBoundingClientRect();
    const pad = r.height * 0.32;
    const xAt = (v) => r.left + pad + ((v - min) / (max - min)) * (r.width - 2 * pad);
    const from = sandbox.states[id]?.state ?? (min + max) / 2;
    await glide({ x: xAt(from), y: r.top + r.height / 2 }, 380);
    finger.style.scale = "0.82";
    const t0 = performance.now();
    for (;;) {
      await frame();
      const t = Math.min(1, (performance.now() - t0) / ms);
      const v = Math.round(from + (to - from) * ease(t));
      setState(id, v);
      pos.x = xAt(v);
      finger.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      if (t >= 1) break;
    }
    finger.style.scale = "1";
    post({ kd: "executed", id, label: at.s.label, name: at.s.label, note: at.s.note ?? "", state: to, value: to });
    await wait(160);
  },
  async tap(label, ms = 420) {
    const el = cellFor(label);
    if (!el) throw new Error(`deck: no cell ${label}`);
    const r = el.getBoundingClientRect();
    await glide({ x: r.left + r.width / 2, y: r.top + r.height / 2 }, ms);
    finger.style.scale = "0.82";
    el.style.transition = "transform .12s ease";
    el.style.transform = "scale(0.92)";
    await wait(110);
    el.click();
    el.style.transform = "";
    finger.style.scale = "1";
    await wait(160);
  },
  async lift() {
    finger.style.opacity = "0";
    await wait(200);
  },
  wait,
  async run(steps) {
    for (const [op, ...args] of steps) await deck[op](...args);
  },
};
window.deck = deck;

let rerenderDeck = () => {};

function Deck() {
  const [, setTick] = useState(0);
  const rerender = () => setTick((t) => t + 1);
  useEffect(() => {
    const refs = new Set();
    for (const s of SOURCE.filter(Boolean)) {
      if (s.icon) refs.add(s.icon);
      for (const st of s.kind?.states ?? []) if (st.icon) refs.add(st.icon);
    }
    setIconReadyCallback(rerender);
    loadIconsForRefs([...refs]).then(() => {
      rerender();
      requestAnimationFrame(() => {
        document.body.dataset.ready = "1";
        post({ kd: "ready" });
      });
    });
    const off = listen("slice-state", rerender);
    rerenderDeck = rerender;
    return () => off.then((f) => f());
  }, []);
  const slices = placed(live());
  const settings = useMemo(() => ({ show_labels: true }), []);
  return (
    <DeckSurface
      settings={settings}
      slices={slices}
      gridCols={COLS}
      gridRows={ROWS}
      frameGridCols={COLS}
      frameGridRows={ROWS}
      hideFrame={params.get("frame") !== "1"}
      fitToParent
      onSlice={(_, idx) => {
        const s = slices[idx];
        const src = SOURCE.find((x) => x && x.id === s?.id);
        if (src) runItem(src);
      }}
      className="flex h-full w-full items-center justify-center overflow-hidden"
    />
  );
}

sandbox.onExecute = ({ item, view, state }) =>
  post({ kd: "executed", id: item.id, label: view.label, name: item.label, note: item.note ?? "", state });

let runGen = 0;
addEventListener("message", async (e) => {
  const m = e.data;
  if (!m?.ndHost) return;
  let data;
  try {
    if (m.cmd === "run") {
      const gen = ++runGen;
      for (const [op, ...args] of m.steps) {
        if (gen !== runGen) break;
        await deck[op](...args);
      }
    }
    if (m.cmd === "stop") {
      runGen++;
      await deck.lift();
    }
    if (m.cmd === "tap") await deck.tap(m.label);
    if (m.cmd === "reveal") {
      shown = m.n;
      rerenderDeck();
      await frame();
    }
    if (m.cmd === "rects") data = rects();
  } catch (err) {
    console.warn(err);
  }
  post({ kd: "done", cmd: m.cmd, token: m.token, data });
});

createRoot(document.getElementById("root")).render(<Deck />);
