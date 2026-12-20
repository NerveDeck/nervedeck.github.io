// Builds the sandbox (the real overlay and deck windows on sample data) into public/sandbox/.
// Runs with the app's own Vite and plugins, so it bundles exactly what the app does:
//   node scripts/build-sandbox.mjs
import { resolve } from "node:path";

const SITE = resolve(import.meta.dirname, "..");
const APP = resolve(SITE, "..", "nervedeck", "app");
const mod = (p) => import(resolve(APP, "node_modules", p));
const { default: react } = await mod("@vitejs/plugin-react/dist/index.js");
const { default: tailwindcss } = await mod("@tailwindcss/vite/dist/index.mjs");

const SHIM = resolve(import.meta.dirname, "src", "tauri");

/** User themes load from the app's `nervedeck-overlay-theme:` scheme; here they're files like the built-ins. */
const themeUrls = {
  name: "sandbox-theme-urls",
  transform(code, id) {
    if (!id.endsWith("/overlay/runtime/theme.js")) return null;
    const out = code.replace(
      /const base = \/windows\/i\.test\(navigator\.userAgent\)[^;]+;/,
      'const base = "/api/registry/themes";',
    );
    if (out === code) throw new Error("sandbox: theme.js changed; update the theme URL rewrite");
    return out;
  },
};

/** The deck shows a slider at its live value (the app's deck draws every slider at mid-range). */
const sliderValues = {
  name: "sandbox-dial-values",
  enforce: "pre",
  transform(code, id) {
    if (!id.endsWith("/components/DeckSurface.jsx")) return null;
    const out = code.replace(/const value = min \+ \(\(max - min\) \/ 2\);/, "const value = s.value ?? (min + ((max - min) / 2));");
    if (out === code) throw new Error("sandbox: DeckSurface changed; update the slider value rewrite");
    return out;
  },
};

/** The site is macOS only: the app's code reads macOS whatever browser shows it. */
const macOs = {
  name: "sandbox-macos",
  transform(code, id) {
    if (!id.endsWith("/src/lib/platform.js")) return null;
    const out = code.replace(/const UA = globalThis\.navigator\?\.userAgent \?\? "";/, 'const UA = "Macintosh";');
    if (out === code) throw new Error("sandbox: platform.js changed; update the platform rewrite");
    return out;
  },
};

/** The config window opens on the deck editor (the app opens on the overlay). */
const openOnDecks = {
  name: "sandbox-open-on-decks",
  transform(code, id) {
    if (!id.endsWith("/config/ConfigApp.jsx")) return null;
    // The app opens on the last view it showed (localStorage), else the overlays.
    const out = code.replace(/const \[configView, setConfigView\] = useState\(\(\) => \{[\s\S]*?\n {2}\}\);/, 'const [configView, setConfigView] = useState("decks");');
    if (out === code) throw new Error("sandbox: ConfigApp changed; update the deck-view rewrite");
    return out;
  },
};

export default {
  root: import.meta.dirname,
  base: "/sandbox/",
  plugins: [themeUrls, sliderValues, macOs, openOnDecks, react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@tauri-apps\/api\/core$/, replacement: resolve(SHIM, "core.js") },
      { find: /^@tauri-apps\/api\/event$/, replacement: resolve(SHIM, "event.js") },
      { find: /^@tauri-apps\/api\/(window|webviewWindow)$/, replacement: resolve(SHIM, "window.js") },
      { find: /^@\//, replacement: resolve(APP, "src") + "/" },
      // One React: the app's components and the sandbox page share the app's copy.
      { find: /^react$/, replacement: resolve(APP, "node_modules", "react") },
      { find: /^react\/(.*)$/, replacement: resolve(APP, "node_modules", "react") + "/$1" },
      { find: /^react-dom$/, replacement: resolve(APP, "node_modules", "react-dom") },
      { find: /^react-dom\/(.*)$/, replacement: resolve(APP, "node_modules", "react-dom") + "/$1" },
    ],
  },
  server: { fs: { allow: [SITE, APP] } },
  logLevel: "warn",
  build: {
    outDir: resolve(SITE, "public", "sandbox"),
    emptyOutDir: true,
    target: "es2022",
    rollupOptions: {
      input: { overlay: resolve(import.meta.dirname, "overlay.html"), deck: resolve(import.meta.dirname, "deck.html"), editor: resolve(import.meta.dirname, "editor.html"), preview: resolve(import.meta.dirname, "preview.html") },
    },
  },
};
