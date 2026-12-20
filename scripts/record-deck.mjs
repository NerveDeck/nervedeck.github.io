// Records the deck footage for the landing page's deck section: the REAL nervedeck-android DeckScreen
// (its web build, on a snapshot of the sample deck) on an iPhone and an iPad, and the app's config
// window on the deck editor, all driven by one script so the three stay in step: a finger taps
// cells on the phone and the iPad, and the editor on the laptop shows the live state change.
//
//   (cd ../nervedeck-android && npx expo export --platform web --output-dir dist-web)
//   node scripts/build-sandbox.mjs      # if public/sandbox/ is stale
//   node scripts/record-deck.mjs
//   node scripts/record-deck.mjs --editor-only   # just editor.mp4 (no android build needed): the
//                                                # taps' results are pushed to it on the same beats
//
// Output in recordings/film/: phone.mp4, tablet.mp4, editor.mp4 (the deck section, 30 fps),
// phone-empty.png, tablet-empty.png (the same screens with an empty profile: the film fills them
// as cells land), rects.json (every cell's box on each screen, for the flying cells).
import { spawnSync } from "node:child_process";
import { createReadStream, existsSync, mkdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import http from "node:http";
import { extname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const SITE = resolve(fileURLToPath(import.meta.url), "..", "..");
const ANDROID = join(SITE, "..", "nervedeck-android", "dist-web");
const OUT = join(SITE, "recordings", "film");
const EDITOR_ONLY = process.argv.includes("--editor-only");
if (!EDITOR_ONLY && !existsSync(join(ANDROID, "index.html"))) throw new Error("build nervedeck-android for web first (see the header)");
mkdirSync(OUT, { recursive: true });

const FPS = 30;
const DURATION = 6; // seconds

// ── the snapshot: the sandbox's sample deck, as the desktop would serve it ──
const { deckProfiles, INITIAL_STATES } = await import(pathToFileURL(join(SITE, "sandbox", "src", "profiles.js")));
const { ICONS } = await import(pathToFileURL(join(SITE, "sandbox", "src", "icons.generated.js")));
const profiles = {
  overlays: [{ id: "deck", type: "matrix", name: "Stream Deck", default_deck_profile: "stream" }],
  deck_profiles: deckProfiles(),
};
const used = new Set();
const walk = (s) => {
  if (!s) return;
  if (s.icon) used.add(s.icon);
  for (const st of s.kind?.states ?? []) if (st.icon) used.add(st.icon);
};
profiles.deck_profiles.forEach((p) => { used.add(p.icon); p.slices.forEach(walk); });
const icons = Object.fromEntries([...used].filter((r) => ICONS[r]).map((r) => {
  const i = ICONS[r];
  return [r, i.kind === "lucide" ? i.svg : `data:image/svg+xml;base64,${Buffer.from(i.svg).toString("base64")}`];
}));
const snapshot = JSON.stringify({ profiles, states: INITIAL_STATES, icons });

// ── the script (seconds into the deck section) ──
// Each tap lands on one device; every device and the editor get the resulting state.
// `result` is what the tap turns the cell into (used when only the editor is recorded).
const SCRIPT = [
  { at: 0.5, on: "phone", tap: "Live", result: ["deck-live", "on"] },
  { at: 1.5, on: "tablet", tap: "Mic", result: ["discord-mute", "muted"] },
  { at: 2.4, on: "phone", tap: "Light", result: ["deck-light", "off"] },
  { at: 3.2, on: "tablet", slide: "Game", from: 70, to: 25, dur: 1.0 },
  { at: 4.7, on: "phone", tap: "Like", result: ["spotify-like", "on"] },
];
const DEVICES = EDITOR_ONLY ? {} : {
  // The phone lies on its side: landscape, the deck's top 4 rows.
  phone: { size: [956, 440], scale: 2, query: { rows: 4, cols: 8, background: "ocean" } },
  tablet: { size: [1376, 1028], scale: 1.5, query: { rows: 6, cols: 8, background: "ocean" } },
};

// ── static server: the android web build at /, the sandbox at /sandbox/, the snapshot ──
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".ttf": "font/ttf", ".webp": "image/webp" };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p === "/deck-demo.json") return res.writeHead(200, { "content-type": "application/json" }).end(snapshot);
  const base = p.startsWith("/sandbox/") || p.startsWith("/overlay-themes/") ? join(SITE, "public") : ANDROID;
  let f = join(base, p);
  if (!f.startsWith(base)) return res.writeHead(403).end();
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
  if (!existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": TYPES[extname(f)] ?? "application/octet-stream" });
  createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();

/** In the page: a finger (a soft touch disc, like iOS's screen-recording touches). */
const FINGER = () => {
  const f = document.createElement("div");
  f.id = "nd-finger";
  f.style.cssText = "position:fixed;left:0;top:0;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:rgba(255,255,255,.55);box-shadow:0 0 0 1.5px rgba(255,255,255,.75),0 6px 18px rgba(0,0,0,.35);pointer-events:none;z-index:99999;opacity:0;transition:none";
  document.documentElement.appendChild(f);
  window.__finger = (x, y, o, s = 1) => {
    f.style.left = `${x}px`;
    f.style.top = `${y}px`;
    f.style.opacity = String(o);
    f.style.transform = `scale(${s})`;
  };
};

async function open(kind, extra = {}) {
  const d = DEVICES[kind];
  const ctx = await browser.newContext({ viewport: { width: d.size[0], height: d.size[1] }, screen: { width: d.size[0], height: d.size[1] }, deviceScaleFactor: d.scale, hasTouch: false });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.error(`  ${kind}: ${e.message}`));
  await page.clock.install();
  await page.goto(`${ORIGIN}/?${new URLSearchParams({ ...d.query, ...extra })}`);
  await page.addStyleTag({ content: "*{caret-color:transparent!important}" });
  await page.evaluate(FINGER);
  for (let i = 0; i < 200 && !(await page.evaluate(() => window.ndDemo?.ready)); i++) await page.clock.runFor(100);
  await page.clock.runFor(1500);
  return page;
}

/** Every cell's box: its label (as shown) → rect, in CSS px. */
const cellRects = (page) => page.evaluate(() => {
  const out = [];
  const seen = new Set();
  for (const el of document.querySelectorAll('[tabindex="0"], [role="button"]')) {
    const r = el.getBoundingClientRect();
    if (r.width < 20 || r.width > 600 || seen.has(el)) continue;
    seen.add(el);
    out.push({ label: el.innerText.trim(), x: r.left, y: r.top, w: r.width, h: r.height });
  }
  // Slider cells aren't pressable: find their caption, then the wide box around it.
  for (const el of document.querySelectorAll("div")) {
    if (el.children.length || !el.innerText?.trim()) continue;
    let box = el.parentElement;
    const long = (b) => { const r = b.getBoundingClientRect(); return r.width >= r.height * 1.6 || r.height >= r.width * 1.6; };
    while (box && !long(box)) box = box.parentElement;
    if (!box) continue;
    const r = box.getBoundingClientRect();
    if (r.height < 40 || r.width > 700 || r.height > 700) continue;
    out.push({ label: el.innerText.trim(), x: r.left, y: r.top, w: r.width, h: r.height, wide: true });
  }
  return out;
});
const find = (rects, label) => {
  const L = label.toUpperCase();
  const r = rects.find((c) => c.label.toUpperCase() === L || c.label.toUpperCase().split("\n").includes(L));
  if (!r) throw new Error(`no cell "${label}" (have: ${rects.map((c) => c.label.replace(/\n/g, "/")).join(", ")})`);
  return r;
};

function ffmpeg(args) {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
  if (r.status !== 0) throw new Error("ffmpeg failed");
}

// ── 1. the empty screens and the cells' boxes ──
const rects = {};
for (const kind of Object.keys(DEVICES)) {
  const page = await open(kind, { profile: "desk" });
  await page.screenshot({ path: join(OUT, `${kind}-empty.png`) });
  await page.context().close();
}

// ── 2. the takes ──
const pages = {};
for (const kind of Object.keys(DEVICES)) {
  pages[kind] = await open(kind);
  rects[kind] = await cellRects(pages[kind]);
}
// The config window on the deck editor (the app's own code: public/sandbox/editor.html).
const EDITOR = { size: [1152, 745], scale: 1.875 };
{
  const ctx = await browser.newContext({ viewport: { width: EDITOR.size[0], height: EDITOR.size[1] }, deviceScaleFactor: EDITOR.scale });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.error(`  editor: ${e.message}`));
  page.on("crash", () => console.error("  editor: crashed"));
  await page.clock.install();
  await page.goto(`${ORIGIN}/sandbox/editor.html?appearance=dark`);
  for (let i = 0; i < 300 && !(await page.evaluate(() => document.body.dataset.ready === "1")); i++) await page.clock.runFor(100);
  await page.clock.runFor(1500);
  // Select a tile (Go Live, the first one the phone taps), so the inspector on the right shows
  // that tile's settings rather than the profile's.
  const first = await page.evaluate(() => {
    const r = document.querySelector('[data-cell-idx="0"]').getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  });
  await page.mouse.click(first[0], first[1]);
  await page.mouse.move(EDITOR.size[0] - 4, EDITOR.size[1] - 4);
  await page.clock.runFor(800);
  // The cells' boxes (the editor's own `rects` answers a parent frame; here we're top level).
  rects.editor = await page.evaluate(() => [...document.querySelectorAll("[data-cell-idx]")].map((el) => {
    const r = el.getBoundingClientRect();
    return { idx: Number(el.dataset.cellIdx), label: el.innerText.trim(), x: r.left, y: r.top, w: r.width, h: r.height };
  }));
  pages.editor = page;
}
if (!EDITOR_ONLY) {
  rects.sizes = { phone: DEVICES.phone.size, tablet: DEVICES.tablet.size, editor: EDITOR.size };
  writeFileSync(join(OUT, "rects.json"), JSON.stringify(rects));
}

const frames = Math.round(DURATION * FPS) + 1;
const dirs = {};
for (const k of Object.keys(pages)) {
  dirs[k] = join(OUT, `${k}-frames`);
  rmSync(dirs[k], { recursive: true, force: true });
  mkdirSync(dirs[k]);
}

/** Pushes a state to every screen (the desktop would, to every client). */
async function broadcast(id, state) {
  for (const k of Object.keys(DEVICES)) await pages[k].evaluate(([id, state]) => window.ndDemo.client.setState(id, state), [id, state]);
  await pages.editor.evaluate(([id, state]) => postMessage({ ndHost: true, cmd: "state", id, state }, "*"), [id, state]);
}

const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
for (let i = 0; i < frames; i++) {
  const t = i / FPS;
  for (const step of SCRIPT) {
    if (EDITOR_ONLY) {
      // The same beat the phone's tap lands on (down, then up 4 frames later).
      const end = step.tap ? step.at + 4 / FPS : step.at + step.dur;
      if (Math.abs(t - end) < 0.5 / FPS) await broadcast(...(step.tap ? step.result : ["game-volume", Math.round(step.to)]));
      continue;
    }
    const page = pages[step.on];
    const R = rects[step.on];
    if (step.tap) {
      const r = find(R, step.tap);
      const x = r.x + r.w / 2, y = r.y + r.h / 2;
      // The finger comes in, presses for 0.12 s, lifts away.
      const k = (t - step.at) / 0.6;
      if (k > -0.6 && k < 1) {
        const inn = Math.min(1, (k + 0.6) / 0.5);
        const out = k > 0.3 ? 1 - (k - 0.3) / 0.7 : 1;
        await page.evaluate(([x, y, o, s]) => window.__finger(x, y, o, s), [x + (1 - inn) * 30, y + (1 - inn) * 40, Math.max(0, Math.min(inn, out)), k >= 0 && k < 0.2 ? 0.86 : 1]);
      }
      if (Math.abs(t - step.at) < 0.5 / FPS) {
        await page.mouse.move(x, y);
        await page.mouse.down();
        step.downAt = i;
      }
      if (step.downAt != null && i === step.downAt + 4) {
        await page.mouse.up();
        step.downAt = null;
        // The app ran it on the desktop; mirror the new state everywhere.
        const last = await page.evaluate(() => window.ndDemo.executed.at(-1));
        if (last?.state != null) await broadcast(last.id, last.state);
      }
    }
    if (step.slide) {
      // The slider's cell (its track runs across it, a little in from each side, at mid-height).
      const r = find(R.filter((c) => c.wide), step.slide);
      const k = (t - step.at) / step.dur;
      // Vertical (taller than wide): the minimum is at the bottom.
      const at = (v) => (r.h > r.w ? [r.x + r.w * 0.5, r.y + r.h * (0.97 - 0.94 * v / 100)] : [r.x + r.w * (0.02 + 0.96 * v / 100), r.y + r.h * 0.48]);
      if (k >= -0.4 && k <= 1.4) {
        const v = step.from + (step.to - step.from) * ease(Math.min(1, Math.max(0, k)));
        const [x, y] = at(v);
        const o = Math.min(1, (k + 0.4) / 0.3, (1.4 - k) / 0.3);
        await page.evaluate(([x, y, o, s]) => window.__finger(x, y, o, s), [x, y, Math.max(0, o), k >= 0 && k <= 1 ? 0.86 : 1]);
        if (k >= 0 && !step.down) { await page.mouse.move(x, y); await page.mouse.down(); step.down = true; }
        if (step.down && k <= 1) { await page.mouse.move(x, y); }
        if (step.down && k > 1) {
          await page.mouse.up();
          step.down = false;
          await broadcast("game-volume", Math.round(step.to));
        }
      }
    }
  }
  for (const [k, page] of Object.entries(pages)) {
    await page.clock.runFor(1000 / FPS);
    await page.screenshot({ path: join(dirs[k], `${String(i + 1).padStart(5, "0")}.png`) });
  }
  if (i % 30 === 0) process.stdout.write(`\rframe ${i + 1}/${frames}  `);
}
process.stdout.write("\n");
for (const k of Object.keys(pages)) {
  ffmpeg(["-framerate", String(FPS), "-i", join(dirs[k], "%05d.png"), "-c:v", "libx264", "-preset", "slow", "-crf", "12", "-pix_fmt", "yuv420p", "-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2", join(OUT, `${k}.mp4`)]);
  rmSync(dirs[k], { recursive: true, force: true });
}
console.log(`wrote ${OUT}`);
await browser.close();
server.close();
