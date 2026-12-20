// Layers a transparent overlay take (scripts/record.mjs) over a background, for the website's videos
// and for marketing mockups.
//
//   node scripts/composite.mjs                                  # every take, over its stand-in plate
//   node scripts/composite.mjs discord-mute-windows --bg ~/clips/valorant.mp4
//   node scripts/composite.mjs discord-mute-windows --bg ~/clips/discord-call.mov --at 0.6,0.5 --scale 1.2
//   node scripts/composite.mjs everyday-macos --bg ~/Desktop/screenshot.png --out ~/Desktop/mock.mp4
//
// Background: a video (looped/trimmed to the take), an image, or by default the scene's stand-in
// plate (public/plates/, recorded frame by frame for the take's length). Use your own screen
// recording of Discord or a game for the real thing.
//
// --at x,y      where the take's center lands on the background, as fractions (default 0.5,0.5)
// --scale s     the take's size relative to the background's height (default 1: same height)
// --start s     skip this many seconds of the background video
// --out file    output path (default public/video/<take>.mp4, plus a .jpg poster)
//
// Output: H.264 MP4 (1920×1080 unless the background is another size), muted, +faststart.
import { spawnSync } from "node:child_process";
import { createReadStream, existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import http from "node:http";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const SITE = resolve(fileURLToPath(import.meta.url), "..", "..");
const PUBLIC = join(SITE, "public");
const REC = join(SITE, "recordings");

const argv = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = argv.indexOf(`--${name}`);
  if (i < 0) return dflt;
  const v = argv[i + 1];
  argv.splice(i, 2);
  return v;
};
const BG = opt("bg", null);
const [AT_X, AT_Y] = (opt("at", "0.5,0.5")).split(",").map(Number);
const SCALE = Number(opt("scale", 1));
const START = Number(opt("start", 0));
const OUT = opt("out", null);
const FPS = Number(opt("fps", 30));

const { SCENES } = await import(join(SITE, "sandbox", "src", "scenes.js"));
const takes = argv.length ? argv : readdirSync(REC).filter((d) => existsSync(join(REC, d, "overlay.webm")));
if (OUT && takes.length !== 1) throw new Error("--out needs exactly one take");

const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { encoding: "utf8" });
  if (r.status !== 0) throw new Error(`${cmd} failed:\n${r.stderr}`);
  return r.stdout;
};
const ffmpeg = (args) => run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args]);
const probe = (f) => JSON.parse(run("ffprobe", ["-v", "error", "-print_format", "json", "-show_format", "-show_streams", f]));

// ── plate recording (lazy: only when a take needs its stand-in) ──
let browser = null, origin = null, server = null;
async function plateVideo(plate, os, seconds) {
  const out = join(REC, "plates", `${plate}-${os}-${seconds.toFixed(1)}s.mp4`);
  if (existsSync(out)) return out;
  if (!browser) {
    const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
    server = http.createServer((req, res) => {
      let f = join(PUBLIC, decodeURIComponent(new URL(req.url, "http://x").pathname));
      if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
      if (!f.startsWith(PUBLIC) || !existsSync(f)) return res.writeHead(404).end();
      res.writeHead(200, { "content-type": TYPES[extname(f)] ?? "application/octet-stream" });
      createReadStream(f).pipe(res);
    });
    await new Promise((r) => server.listen(0, "127.0.0.1", r));
    origin = `http://127.0.0.1:${server.address().port}`;
    const base = join(process.env.HOME, ".cache", "ms-playwright");
    const dir = existsSync(base) && readdirSync(base).filter((d) => d.startsWith("chromium-")).sort().pop();
    browser = await chromium.launch({
      executablePath: process.env.CHROME ?? (dir ? join(base, dir, "chrome-linux64", "chrome") : undefined),
      args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
    });
  }
  const frames = join(REC, "plates", `${plate}-${os}-frames`);
  rmSync(frames, { recursive: true, force: true });
  mkdirSync(frames, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
  const page = await ctx.newPage();
  await page.clock.install();
  await page.goto(`${origin}/plates/?plate=${plate}&os=${os}`);
  await page.waitForFunction(() => document.body.dataset.ready === "1", null, { timeout: 30000 });
  await page.clock.pauseAt(Date.now() + 1000);
  const n = Math.ceil(seconds * FPS);
  for (let i = 0; i < n; i++) {
    await page.clock.runFor(1000 / FPS);
    await page.screenshot({ path: join(frames, `${String(i).padStart(5, "0")}.jpg`), type: "jpeg", quality: 92 });
  }
  await ctx.close();
  ffmpeg(["-framerate", String(FPS), "-i", join(frames, "%05d.jpg"), "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", out]);
  rmSync(frames, { recursive: true, force: true });
  return out;
}

for (const take of takes) {
  const dir = join(REC, take);
  const ov = join(dir, "overlay.webm");
  if (!existsSync(ov)) throw new Error(`no take ${take} (run scripts/record.mjs first)`);
  const [scene, os] = take.match(/^(.*?)(?:-(macos|windows|linux))?$/).slice(1);
  const seconds = Number(probe(ov).format.duration);

  let bg = BG && resolve(BG);
  if (!bg && scene.startsWith("deck-")) {
    // The deck fills a device screen: a deep, quiet backdrop like the phone remote's.
    const { width, height } = probe(ov).streams[0];
    bg = join(REC, "plates", `${scene}-backdrop.png`);
    mkdirSync(join(REC, "plates"), { recursive: true });
    ffmpeg(["-f", "lavfi", "-i", `gradients=s=${width}x${height}:c0=0x15171d:c1=0x0b0c10:x0=0:y0=0:x1=0:y1=${height}:n=2`, "-frames:v", "1", bg]);
    process.stdout.write(`${take}: over the deck backdrop… `);
  } else if (!bg) {
    const plate = SCENES[scene]?.bg ?? "desktop";
    process.stdout.write(`${take}: recording the ${plate} plate… `);
    bg = await plateVideo(plate, os ?? "macos", seconds);
  } else process.stdout.write(`${take}: over ${bg}… `);

  const isImage = /\.(png|jpe?g|webp)$/i.test(bg);
  const bgStream = probe(bg).streams.find((s) => s.codec_type === "video");
  // Output at the background's size, at most 1920 wide, even dimensions.
  const W = Math.min(scene.startsWith("deck-") ? 1400 : 1920, bgStream.width) & ~1;
  const H = Math.round((W * bgStream.height) / bgStream.width) & ~1;
  const oh = Math.round(H * SCALE) & ~1;
  const bgIn = isImage ? ["-loop", "1", "-i", bg] : ["-stream_loop", "-1", "-ss", String(START), "-i", bg];
  const out = OUT ? resolve(OUT) : join(PUBLIC, "video", `${take}.mp4`);
  mkdirSync(resolve(out, ".."), { recursive: true });
  ffmpeg([
    ...bgIn,
    "-c:v", "libvpx-vp9", "-i", ov, // libvpx keeps the alpha channel
    "-filter_complex",
    `[0:v]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},fps=${FPS},format=yuv420p[bg];` +
    `[1:v]scale=-2:${oh},fps=${FPS}[ov];` +
    `[bg][ov]overlay=x=${AT_X}*W-w/2:y=${AT_Y}*H-h/2:shortest=1,format=yuv420p[v]`,
    "-map", "[v]", "-t", String(seconds), "-an",
    "-c:v", "libx264", "-crf", "21", "-preset", "slow", "-movflags", "+faststart", out,
  ]);
  // Poster from the same moment as the take's own poster.
  ffmpeg(["-ss", String(seconds * 0.62), "-i", out, "-frames:v", "1", "-q:v", "3", out.replace(/\.mp4$/, ".jpg")]);
  console.log(`→ ${out.replace(SITE + "/", "")}`);
}
if (browser) await browser.close();
server?.close();
