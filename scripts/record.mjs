// Records the sandbox's scripted moments (sandbox/src/scenes.js, deck scenes below) frame by frame
// on a transparent background, so they can be layered over any app or game footage.
//
//   node scripts/record.mjs                       # every scene, every OS that matters
//   node scripts/record.mjs discord-mute --os windows --fps 60
//   node scripts/record.mjs deck-phone deck-tablet
//
// Needs public/sandbox/ (node scripts/build-sandbox.mjs) and Playwright's Chromium
// (`npx playwright install chromium`, or set CHROME=/path/to/chrome).
//
// Deterministic: Playwright's fake clock drives the director's timers and the engine's, and every
// CSS transition is paused and stepped to the frame's time, so a 60 fps take has no dropped frames.
//
// Output, per scene, in recordings/<scene>[-<os>]/ (git-ignored; frames are deleted after encoding):
//   overlay.webm       VP9 with alpha: browsers (not Safari), web editors
//   overlay.mov        ProRes 4444 with alpha: Final Cut, Premiere, DaVinci, After Effects
//   overlay-stacked.mp4  H.264, colour on top and alpha below: any player; the site's shader
//                        and composite.mjs put it back together (works in Safari)
//   poster.png         a still with alpha, at the scene's most telling moment
import { spawnSync } from "node:child_process";
import { createReadStream, existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import http from "node:http";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const SITE = resolve(fileURLToPath(import.meta.url), "..", "..");
const PUBLIC = join(SITE, "public");
const OUT = join(SITE, "recordings");

// ── args ──
const argv = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = argv.indexOf(`--${name}`);
  if (i < 0) return dflt;
  const v = argv[i + 1];
  argv.splice(i, 2);
  return v;
};
const FPS = Number(opt("fps", 30));
const OS_ARG = opt("os", null);
const WIDTH = Number(opt("width", 1280));
const HEIGHT = Number(opt("height", 720));
const SCALE = Number(opt("scale", 1.5));
const KEEP_FRAMES = argv.includes("--keep-frames") && argv.splice(argv.indexOf("--keep-frames"), 1);

const { SCENES } = await import(join(SITE, "sandbox", "src", "scenes.js"));

/** Deck takes: a finger taps cells on the phone (4 × 6) and tablet (8 × 8) layouts. */
const DECK_SCENES = {
  "deck-phone": {
    page: "deck", query: { layout: "phone", finger: "1" }, size: [430, 932], scale: 2,
    steps: [["wait", 500], ["tap", "Go Live"], ["wait", 500], ["tap", "Mute"], ["wait", 400], ["tap", "BRB"], ["wait", 400], ["tap", "Key Light"], ["wait", 500], ["lift"], ["wait", 400]],
  },
  "deck-tablet": {
    page: "deck", query: { layout: "tablet", finger: "1" }, size: [1366, 1024], scale: 1.5,
    steps: [["wait", 500], ["tap", "Go Live"], ["wait", 450], ["tap", "Mute"], ["wait", 400], ["tap", "Key Light"], ["wait", 400], ["tap", "Like"], ["wait", 400], ["tap", "BRB"], ["wait", 500], ["lift"], ["wait", 400]],
  },
};

// Every overlay scene once per OS, deck scenes once.
const ALL = [...Object.keys(SCENES), ...Object.keys(DECK_SCENES)];
const wanted = argv.length ? argv : ALL;
for (const w of wanted) if (!ALL.includes(w)) throw new Error(`unknown scene "${w}"; have: ${ALL.join(", ")}`);

// ── static server over public/ ──
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".gif": "image/gif", ".woff2": "font/woff2", ".webp": "image/webp" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let f = join(PUBLIC, p);
  if (!f.startsWith(PUBLIC)) return res.writeHead(403).end();
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
  if (!existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": TYPES[extname(f)] ?? "application/octet-stream" });
  createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;

const chromePath = process.env.CHROME ?? (() => {
  const base = join(process.env.HOME, ".cache", "ms-playwright");
  const dir = existsSync(base) && readdirSync(base).filter((d) => d.startsWith("chromium-")).sort().pop();
  return dir ? join(base, dir, "chrome-linux64", "chrome") : undefined;
})();
const browser = await chromium.launch({ executablePath: chromePath });

/** In the page: pause every CSS animation/transition and step it to the virtual time. */
const STEPPER = () => {
  let now = 0;
  const born = new WeakMap();
  window.__step = (dt) => {
    now += dt;
    for (const a of document.getAnimations()) {
      if (!born.has(a)) {
        born.set(a, now - (a.currentTime ?? 0));
        a.pause();
      }
      a.currentTime = Math.max(0, now - born.get(a));
    }
  };
};

function ffmpeg(args) {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
  if (r.status !== 0) throw new Error(`ffmpeg failed: ${args.join(" ")}`);
}

async function record(name, os) {
  const deckScene = DECK_SCENES[name];
  const scene = deckScene ?? SCENES[name];
  const [w, h] = deckScene?.size ?? [WIDTH, HEIGHT];
  const scale = deckScene?.scale ?? SCALE;
  const dir = join(OUT, os ? `${name}-${os}` : name);
  const frames = join(dir, "frames");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(frames, { recursive: true });

  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.error(`  page error: ${e.message}`));
  await page.clock.install();
  await page.addInitScript(STEPPER);

  const q = new URLSearchParams(deckScene ? deckScene.query : { os, cursor: "1", interactive: "0", theme: scene.theme ?? "nervedeck-dark" });
  const url = `${ORIGIN}/sandbox/${deckScene ? "deck" : "overlay"}.html?${q}`;
  await page.goto(url);
  await page.waitForFunction(() => document.body.dataset.ready === "1", null, { timeout: 20000 });
  if (!deckScene) await page.evaluate(() => document.body.classList.add("recording"));

  // From here on, time only moves when we say so.
  await page.clock.pauseAt(Date.now() + 1000);
  await page.evaluate(([steps, isDeck]) => {
    window.__done = false;
    const run = isDeck ? window.deck.run(steps) : window.kd.run(steps);
    run.then(() => (window.__done = true), (e) => { console.error(e); window.__done = "error: " + e.message; });
  }, [scene.steps, !!deckScene]);

  const dt = 1000 / FPS;
  let i = 0;
  const t0 = Date.now();
  for (;;) {
    await page.clock.runFor(dt);
    const done = await page.evaluate((d) => (window.__step(d), window.__done), dt);
    await page.screenshot({ path: join(frames, `${String(i).padStart(5, "0")}.png`), omitBackground: true });
    i++;
    if (typeof done === "string") throw new Error(`${name}: ${done}`);
    if (done === true || i > FPS * 60) break;
  }
  await ctx.close();
  process.stdout.write(`  ${i} frames in ${((Date.now() - t0) / 1000).toFixed(1)} s → encoding… `);

  const input = ["-framerate", String(FPS), "-i", join(frames, "%05d.png")];
  ffmpeg([...input, "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", "28", "-row-mt", "1", "-auto-alt-ref", "0", join(dir, "overlay.webm")]);
  ffmpeg([...input, "-c:v", "prores_ks", "-profile:v", "4444", "-pix_fmt", "yuva444p10le", "-vendor", "apl0", join(dir, "overlay.mov")]);
  // Colour above, alpha (as grey) below; even dimensions for H.264.
  ffmpeg([...input, "-filter_complex",
    "[0:v]format=rgba,split[c][a];[c]format=rgb24[cc];[a]alphaextract,format=rgb24[aa];[cc][aa]vstack,scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p[v]",
    "-map", "[v]", "-c:v", "libx264", "-crf", "18", "-preset", "slow", "-movflags", "+faststart", join(dir, "overlay-stacked.mp4")]);
  // The poster: 70% of the way through, where the result shows.
  const pick = String(Math.floor(i * 0.62)).padStart(5, "0");
  ffmpeg(["-i", join(frames, `${pick}.png`), join(dir, "poster.png")]);
  if (!KEEP_FRAMES) rmSync(frames, { recursive: true, force: true });
  console.log(`done → ${dir.replace(SITE + "/", "")}`);
}

const OSES = OS_ARG ? [OS_ARG] : ["macos", "windows", "linux"];
for (const name of wanted) {
  if (DECK_SCENES[name]) {
    console.log(`${name}`);
    await record(name, null);
    continue;
  }
  // One take per OS: the cursor, the system actions and the app names differ.
  for (const os of OSES) {
    console.log(`${name} (${os})`);
    await record(name, os);
  }
}
await browser.close();
server.close();
