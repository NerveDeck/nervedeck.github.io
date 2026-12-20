// The app's config window (NerveDeck/app/src/config/ConfigApp.jsx) open on the deck editor, on the
// sample 8 × 8 deck (profiles.js `deckGrid`). The website shows it on the laptop and flies its
// cells to the phone; it asks for their boxes with `rects`.
//
// URL: editor.html?appearance=dark|light
import { createRoot } from "react-dom/client";
import { ConfigApp } from "@/config/ConfigApp";
import { Toaster } from "@/components/ui/sonner";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { resolveSliceView } from "@/lib/actions";
import { sandbox, setState } from "./backend.js";
import { ICONS } from "./icons.generated.js";
import "./editor.css";

// The action palette at its smallest, so the grid gets the room.
try { localStorage.setItem("nervedeck.paletteHeight", "160"); } catch { /* no storage: the default height */ }

document.documentElement.classList.add("config-window");
document.body.classList.add("config-window-body");
const post = (msg) => parent !== window && parent.postMessage({ ndSandbox: true, ...msg }, "*");

/** The open deck's cells with their boxes (frame px), for the page to fly copies of them. */
function rects() {
  const grid = sandbox.decks.stream.slices;
  const out = [];
  for (const el of document.querySelectorAll("[data-cell-idx]")) {
    const idx = Number(el.dataset.cellIdx);
    const s = grid[idx];
    const type = s?.kind?.type;
    if (!s || type === "empty" || type === "slider_span") continue;
    const len = type === "slider" ? s.kind.span?.length ?? 2 : 1;
    let r = el.getBoundingClientRect();
    if (len > 1) {
      const last = document.querySelector(`[data-cell-idx="${idx + len - 1}"]`)?.getBoundingClientRect();
      if (last) r = { left: r.left, top: r.top, width: last.right - r.left, height: r.height };
    }
    const v = type === "slider" ? s : { ...s, ...resolveSliceView(s, sandbox.states[s.id]) };
    out.push({ idx, id: s.id, label: v.label, svg: ICONS[v.icon]?.svg ?? "", brand: !!v.icon?.startsWith("brand/"), slider: type === "slider", x: r.left, y: r.top, w: r.width, h: r.height });
  }
  return out;
}

// The macOS window's traffic lights (the app leaves room for them; the real ones are native).
const lights = document.createElement("div");
lights.className = "sandbox-traffic-lights";
lights.innerHTML = "<i></i><i></i><i></i>";
document.body.appendChild(lights);

let announced = false;
new MutationObserver(() => {
  if (announced || !document.querySelector("[data-cell-idx]") || !document.querySelector("[data-cell-idx] img, [data-cell-idx] svg")) return;
  announced = true;
  // Icons arrive a moment after the grid.
  setTimeout(() => {
    document.body.dataset.ready = "1";
    post({ kd: "ready" });
  }, 400);
}).observe(document.body, { subtree: true, childList: true });

addEventListener("message", async (e) => {
  const m = e.data;
  if (!m?.ndHost) return;
  let data;
  if (m.cmd === "rects") data = rects();
  if (m.cmd === "state") setState(m.id, m.state);
  post({ kd: "done", cmd: m.cmd, token: m.token, data });
});

createRoot(document.getElementById("root")).render(
  <ErrorBoundary>
    <ConfigApp />
    <Toaster />
  </ErrorBoundary>,
);
