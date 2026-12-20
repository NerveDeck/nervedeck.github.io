// The overlay the remote section's Mouse scene opens from the phone: stills of the real overlay
// (public/sandbox/overlay.html) on a voice-chat ring, at rest and with the pointer on Mute, and where
// Mute sits, so the drawn pointer lands on it. A kind of app, no app named (the homepage rule).
// Writes public/media/remote-overlay.webp, remote-overlay-hover.webp and lib/remote-overlay.generated.json.
//   node scripts/remote-overlay.mjs
import { spawnSync } from "node:child_process";
import { createReadStream, existsSync, rmSync, statSync, writeFileSync } from "node:fs";
import http from "node:http";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const SITE = resolve(fileURLToPath(import.meta.url), "..", "..");
const PUBLIC = join(SITE, "public");
const SIZE = 320;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  const f = join(PUBLIC, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!f.startsWith(PUBLIC) || !existsSync(f) || statSync(f).isDirectory()) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": TYPES[extname(f)] ?? "application/octet-stream" });
  createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;

const item = (label, icon) => ({ id: `voice-${icon}`, label, icon, kind: { type: "button", plugin: "nervedeck-actions", action_type: "demo", inputs: {} } });
const profile = {
  id: "voice", name: "Voice chat", icon: "audio-lines",
  items: [item("Mute", "mic"), item("Deafen", "headphones"), item("Camera", "video"), item("Share", "screen-share"), item("Volume", "volume-2"), item("Leave", "phone-off")],
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: SIZE, height: SIZE }, deviceScaleFactor: 2 });
page.on("pageerror", (e) => console.error(e.message));
await page.goto(`${ORIGIN}/sandbox/overlay.html?os=macos&interactive=0&theme=nervedeck-dark`, { waitUntil: "load" });
await page.waitForFunction(() => document.body.dataset.ready === "1");
const send = (cmd) => page.evaluate((cmd) => postMessage({ ndHost: true, token: 1, ...cmd }, "*"), cmd);
await send({ cmd: "profile", profile });
await page.waitForTimeout(500);
await send({ cmd: "run", steps: [["setPointer", { x: 0.5, y: 0.5 }], ["open", "voice"]] });
await page.waitForTimeout(1500);
const shot = async (name) => {
  const png = join(PUBLIC, "media", `${name}.png`);
  await page.screenshot({ path: png, omitBackground: true });
  const r = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", png, "-c:v", "libwebp", "-pix_fmt", "yuva420p", "-quality", "90", join(PUBLIC, "media", `${name}.webp`)], { stdio: "inherit" });
  if (r.status !== 0) throw new Error("ffmpeg failed");
  rmSync(png);
};
await shot("remote-overlay");
await page.evaluate(() => window.kd.move("Mute", 300));
await page.waitForTimeout(900);
const mute = await page.evaluate(() => window.kd.pointer);
await shot("remote-overlay-hover");
writeFileSync(join(SITE, "lib", "remote-overlay.generated.json"), JSON.stringify({ size: SIZE, center: [SIZE / 2, SIZE / 2], mute: [Math.round(mute.x), Math.round(mute.y)] }) + "\n");
console.log("mute at", mute);
await browser.close();
server.close();
