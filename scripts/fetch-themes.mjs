// Writes every registry theme's files to public/api/registry/themes/<id>/ before the build, so the
// static site serves them at the path the overlay sandbox asks for (sandbox/vite.config.mjs).
// Each zip is checked against the sha256 the registry gives. The output is not committed.
//
//   node scripts/fetch-themes.mjs      (npm run build runs it)
import { createHash } from "node:crypto";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { unzipSync } from "fflate";

const SITE = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const REGISTRY = process.env.NEXT_PUBLIC_APP_SITE_URL || "https://nervedeck.github.io/nervedeck-registry";
const OUT = join(SITE, "public", "api", "registry", "themes");

const res = await fetch(`${REGISTRY}/themes/registry.json`);
if (!res.ok) throw new Error(`theme registry: HTTP ${res.status}`);
const { themes = [] } = await res.json();
rmSync(OUT, { recursive: true, force: true });
let files = 0;
for (const t of themes) {
  if (!/^[a-z0-9-]+$/.test(t.id)) throw new Error(`bad theme id ${t.id}`);
  const zip = await fetch(t.zipUrl);
  if (!zip.ok) throw new Error(`${t.zipUrl}: HTTP ${zip.status}`);
  const bytes = new Uint8Array(await zip.arrayBuffer());
  const sha = createHash("sha256").update(bytes).digest("hex");
  if (t.sha256 && sha !== t.sha256.toLowerCase()) throw new Error(`${t.id}: sha256 ${sha}, registry says ${t.sha256}`);
  for (const [name, data] of Object.entries(unzipSync(bytes))) {
    if (name.endsWith("/")) continue;
    const dest = normalize(join(OUT, t.id, name));
    if (!dest.startsWith(join(OUT, t.id))) throw new Error(`${t.id}: ${name} leaves the theme folder`);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, data);
    files++;
  }
}
console.log(`themes: ${themes.length} themes, ${files} files → public/api/registry/themes/`);
