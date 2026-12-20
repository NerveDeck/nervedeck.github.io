"use client";

// The phone app's screens, drawn for the site in a theme's phone look. Layouts come from the
// app's deck: the centred grid with the page dots under it. Everything is
// in the app's dp at a phone's size (393 × 852, immersive: no status or navigation bar) and
// scaled to the box it is put in.
import {
  Camera, ChevronDown, ChevronLeft, ChevronRight, ChevronsRight, CircleDot, Ellipsis, Gamepad2, Headphones, Heart, LampDesk,
  Mic, MonitorOff, Music, Pause, Play, Radio, Square, StepForward, Timer, type LucideIcon,
} from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

// ── Themes (lib/themes.js `makeTheme`) ───────────────────────────────────────────────────────
type Layer = { type: string; angle?: number; cx?: number; cy?: number; r?: number; stops: (string | number)[][] };
type Spec = {
  name?: string;
  mode: string;
  colors: { bg: string; panel: string; panelAlt: string; text: string; subtext: string; faint: string; accent: string; onAccent: string; onBackground?: string; line?: string };
  cell: { fill: string; emptyFill?: string; border: string; emptyBorder?: string; borderWidth?: number; radius?: { factor: number; min: number; max: number }; icon: string; label?: string; dialFill?: string };
  background: { base: string; layers?: Layer[]; image?: string };
};

/** The two built-ins ship in the app (src/lib/themes.js BUILTIN_SPECS), not in the themes repo. */
const BUILTIN: Record<string, Spec> = {
  "nervedeck-dark": {
    name: "Midnight",
    mode: "dark",
    colors: { bg: "#000000", panel: "#0d0d0d", panelAlt: "#070707", text: "#f2f2f2", subtext: "#b4b4b8", faint: "#7c7c82", accent: "#6ce39a", onAccent: "#04160b", line: "rgba(255,255,255,0.16)" },
    cell: { fill: "rgba(0,0,0,0.78)", emptyFill: "rgba(0,0,0,0.4)", border: "rgba(255,255,255,0.16)", emptyBorder: "rgba(255,255,255,0.07)", borderWidth: 1, icon: "#ebebeb" },
    background: { base: "#000000", layers: [{ type: "radial", cx: 0.5, cy: 0, r: 0.9, stops: [[0, "#6ce39a", 0.16], [1, "#000000", 0]] }] },
  },
  "nervedeck-light": {
    name: "Daylight",
    mode: "light",
    colors: { bg: "#f2f2f7", panel: "#ffffff", panelAlt: "#e6e6ec", text: "#1c1c1e", subtext: "#515154", faint: "#8a8a8e", accent: "#007aff", onAccent: "#ffffff" },
    cell: { fill: "rgba(250,250,252,0.8)", emptyFill: "rgba(255,255,255,0.35)", border: "rgba(0,0,0,0.12)", emptyBorder: "rgba(0,0,0,0.06)", borderWidth: 1, icon: "#1c1c1e" },
    background: { base: "#eef1f6", layers: [{ type: "linear", angle: 160, stops: [[0, "#fafbfd"], [1, "#dfe5f0"]] }, { type: "radial", cx: 0.85, cy: 0.1, r: 0.8, stops: [[0, "#8fc2ff", 0.35], [1, "#8fc2ff", 0]] }] },
  },
};
/**
 * The registry themes' phone looks (each theme's phone.json, read from the registry by the page:
 * lib/registry.ts `listPhoneThemes`), for every phone drawn under this provider.
 */
const PhoneThemes = createContext<Record<string, Spec>>({});
export function PhoneThemesProvider({ themes, children }: { themes: Record<string, unknown>; children: ReactNode }) {
  return <PhoneThemes.Provider value={themes as Record<string, Spec>}>{children}</PhoneThemes.Provider>;
}

function alpha(c: string, o: number) {
  let h = c.replace("#", "");
  if (!/^[0-9a-f]{3,6}$/i.test(h)) return c;
  if (h.length === 3) h = h.split("").map((x) => x + x).join("");
  const n = parseInt(h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${o})`;
}

export type PhoneLook = ReturnType<typeof look>;
function look(spec: Spec) {
  const c = spec.colors;
  const onBg = c.onBackground ?? c.text;
  const line = c.line ?? alpha(c.text, 0.12);
  return {
    mode: spec.mode,
    bg: c.bg, panel: c.panel, panelAlt: c.panelAlt, text: c.text, textSoft: c.subtext,
    textFaint: alpha(onBg, 0.55), onBg, line, track: alpha(onBg, 0.22),
    active: c.accent, onActive: c.onAccent,
    cell: {
      fill: spec.cell.fill, emptyFill: spec.cell.emptyFill ?? "transparent", border: spec.cell.border, emptyBorder: spec.cell.emptyBorder ?? "transparent",
      borderWidth: spec.cell.borderWidth ?? 1.5, radius: spec.cell.radius ?? { factor: 0.16, min: 8, max: 24 },
      icon: spec.cell.icon, label: spec.cell.label ?? spec.cell.icon, dialFill: spec.cell.dialFill ?? c.accent, sliderTrack: alpha(spec.cell.icon, 0.22),
    },
    background: spec.background,
  };
}
/** A theme's phone look: a built-in, a registry theme from the provider, else Midnight. */
export function usePhoneLook(id: string) {
  const themes = useContext(PhoneThemes);
  return look(BUILTIN[id] ?? themes[id] ?? BUILTIN["nervedeck-dark"]);
}

const EASE = "background-color .6s ease, border-color .6s ease, color .6s ease";
const abs = (x: number, y: number, w: number, h: number): CSSProperties => ({ position: "absolute", left: x, top: y, width: w, height: h });

// ── Backdrop (components/ThemeBackground.jsx) ────────────────────────────────────────────────
function cssLayer(l: Layer) {
  const stops = l.stops.map(([o, col, op]) => `${op != null ? alpha(String(col), Number(op)) : col} ${Number(o) * 100}%`).join(", ");
  // The app draws it in the box's own units (SVG objectBoundingBox), so `r` is a fraction of the
  // width across and of the height down: an ellipse in CSS.
  if (l.type === "radial") {
    const r = (l.r ?? 0.5) * 100;
    return `radial-gradient(${r}% ${r}% at ${(l.cx ?? 0.5) * 100}% ${(l.cy ?? 0.5) * 100}%, ${stops})`;
  }
  return `linear-gradient(${l.angle ?? 180}deg, ${stops})`;
}
export function Backdrop({ L, landscape = false }: { L: PhoneLook; landscape?: boolean }) {
  const b = L.background;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: b.base, transition: EASE }}>
      {b.image ? (
        <>
          {/* In landscape the app turns the portrait art 90° so it fills the screen uncropped. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={b.image}
            alt=""
            style={landscape
              // A few points over every edge: an image ending exactly at the glass leaves a light seam.
              ? { position: "absolute", left: (852 - 393) / 2 - 4, top: (393 - 852) / 2 - 4, width: 393 + 8, height: 852 + 8, transform: "rotate(270deg)", objectFit: "cover", maxWidth: "none" }
              : { position: "absolute", left: -4, top: -4, width: "calc(100% + 8px)", height: "calc(100% + 8px)", objectFit: "cover", maxWidth: "none" }}
          />
          <div style={{ position: "absolute", inset: 0, background: /^#[0-9a-f]{6}$/i.test(L.bg) ? alpha(L.bg, 0.25) : "rgba(0,0,0,.25)" }} />
        </>
      ) : (
        (b.layers ?? []).map((l, i) => <div key={i} style={{ position: "absolute", inset: 0, background: cssLayer(l) }} />)
      )}
    </div>
  );
}

// ── The room at the top of the screen ─────────────────────────────────────────
/** The room the deck keeps free at the top (portrait) or the left (landscape). */
export const RESERVE = { top: 88, left: 52 };
export const SCREEN = { w: 393, h: 852 };

// ── Deck (screens/DeckScreen.jsx) ───────────────────────────────────────────────────────────
const GAP = 10, SIDE_INSET = 6, BOTTOM_ZONE = 60;
/** A deck cell in reading order: a key, or empty. A phone has only keys. */
export type DeckCell = { label: string; icon: LucideIcon } | null;
type Cell = DeckCell;
/** A deck of the kind the demo device ships: streaming, music and lights. */
const DECK_PORTRAIT: Cell[] = [
  { label: "Live", icon: Radio }, { label: "Rec", icon: CircleDot }, { label: "Mic", icon: Mic }, { label: "Deaf", icon: Headphones },
  { label: "Cam", icon: Camera }, { label: "Scene", icon: Gamepad2 }, { label: "Light", icon: LampDesk }, { label: "Timer", icon: Timer },
  { label: "Music", icon: Music }, { label: "Pause", icon: Pause }, { label: "Skip", icon: StepForward }, { label: "Like", icon: Heart },
  { label: "Prev", icon: ChevronLeft }, { label: "Play", icon: Play }, { label: "Next", icon: ChevronsRight }, { label: "More", icon: Ellipsis },
];
const DECK_LANDSCAPE: Cell[] = [
  { label: "Live", icon: Radio }, { label: "Rec", icon: CircleDot }, { label: "Mic", icon: Mic }, { label: "Deaf", icon: Headphones }, { label: "Cam", icon: Camera }, { label: "Light", icon: LampDesk },
  { label: "Scene", icon: Gamepad2 }, { label: "Music", icon: Music }, { label: "Pause", icon: Pause }, { label: "Skip", icon: StepForward }, { label: "Like", icon: Heart }, { label: "Timer", icon: Timer },
  { label: "Prev", icon: ChevronLeft }, { label: "Play", icon: Play }, { label: "Next", icon: ChevronsRight }, { label: "Song", icon: Music }, { label: "Pause", icon: Pause }, { label: "More", icon: Ellipsis },
];

/** The deck; `cells` (4 × 4 upright, 6 × 3 sideways) replaces the sample deck, `cellsKey` fades a new set in. */
export function DeckScreen({ L, landscape = false, cells: given, cellsKey }: { L: PhoneLook; landscape?: boolean; cells?: DeckCell[]; cellsKey?: string }) {
  const W = landscape ? SCREEN.h : SCREEN.w, H = landscape ? SCREEN.w : SCREEN.h;
  const [rows, cols, sample] = landscape ? [3, 6, DECK_LANDSCAPE] : [4, 4, DECK_PORTRAIT];
  const cells = given ?? sample;
  // DeckScreen.jsx: below the handle's room in portrait; in landscape the top keeps the same
  // band as the page dots' strip at the bottom (the header lives in it), so the grid is centred.
  const top = landscape ? Math.max(0, BOTTOM_ZONE) : RESERVE.top;
  const side = landscape ? RESERVE.left : 0;
  /** The header row (`topRow`): in the flow above the grid in portrait, inside the top band in landscape. */
  const HEADER = 10 + 15 + 2;
  const gridTop = landscape ? top : top + HEADER;
  const area = { x: side + SIDE_INSET, y: gridTop, w: W - 2 * side - 2 * SIDE_INSET, h: H - BOTTOM_ZONE - gridTop };
  const size = Math.floor(Math.min((area.w - (cols - 1) * GAP) / cols, (area.h - (rows - 1) * GAP) / rows));
  const gw = cols * size + (cols - 1) * GAP, gh = rows * size + (rows - 1) * GAP;
  const ox = area.x + (area.w - gw) / 2, oy = area.y + (area.h - gh) / 2;
  const radius = Math.max(L.cell.radius.min, Math.min(L.cell.radius.max, size * L.cell.radius.factor));
  const glass = (empty: boolean): CSSProperties => ({
    background: empty ? L.cell.emptyFill : L.cell.fill,
    boxShadow: `inset 0 0 0 ${L.cell.borderWidth}px ${empty ? L.cell.emptyBorder : L.cell.border}`,
    borderRadius: radius,
    backdropFilter: "blur(14px)",
    transition: EASE,
  });
  const label: CSSProperties = { color: L.cell.label, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.4, fontSize: Math.max(9, Math.round(10 * (size / 46))), lineHeight: 1.1, transition: EASE };
  return (
    <>
      <Backdrop L={L} landscape={landscape} />
      <div style={{ ...abs(side + SIDE_INSET + 16, landscape ? 10 : top + 10, W - 2 * side - 2 * SIDE_INSET - 32, 15), color: L.textFaint, fontSize: 12, fontWeight: 700, letterSpacing: 0.6, textTransform: "uppercase", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "15px", transition: EASE }}>
        Deck / Streaming
      </div>
      <style>{"@keyframes nd-cells-in { from { opacity: 0; transform: scale(.96); } }"}</style>
      <div key={cellsKey} style={{ position: "absolute", inset: 0, animation: cellsKey ? "nd-cells-in .5s ease both" : undefined }}>
      {cells.map((c, i) => {
        const r = Math.floor(i / cols), col = i % cols;
        const x = ox + col * (size + GAP), y = oy + r * (size + GAP);
        if (c === null) return null;
        const Icon = c.icon;
        return (
          <div key={i} style={{ ...abs(x, y, size, size), ...glass(false), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
            <Icon size={size * 0.46 * 0.72} color={L.cell.icon} strokeWidth={2} style={{ transition: "color .6s ease" }} />
            <div style={label}>{c.label}</div>
          </div>
        );
      })}
      </div>
      {/* The page dots: the swipe band at the bottom, three profiles, the first one showing. */}
      <div style={{ ...abs(0, H - BOTTOM_ZONE + 8, W, 6), display: "flex", justifyContent: "center", gap: 8 }}>
        {[0, 1, 2].map((d) => <div key={d} style={{ width: d ? 6 : 16, height: 6, borderRadius: 3, background: d ? L.track : L.active, transition: EASE }} />)}
      </div>
    </>
  );
}

// ── The phone ──────────────────────────────────────────────────────────────────────────────
/** A phone in a theme showing the deck, as wide as its container. */
export function ThemePhone({ theme, landscape = false, cells, cellsKey }: { theme: string; landscape?: boolean; cells?: DeckCell[]; cellsKey?: string }) {
  const L = usePhoneLook(theme);
  const ref = useRef<HTMLDivElement>(null);
  const W = landscape ? SCREEN.h : SCREEN.w, H = landscape ? SCREEN.w : SCREEN.h;
  const [k, setK] = useState(0);
  useEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(() => setK(el.clientWidth / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, [W]);
  // The drawing covers the whole screen, edge to edge: scaled to the larger of the two fits (a
  // hair over, centred) on a screen painted the theme's own base colour, so no sliver of the bezel
  // or the page shows between the drawing and the rounded glass. The clip is its own layer
  // (isolate + translateZ), which keeps the browser from drawing a seam along the rounded edge.
  const cover = k * 1.012;
  return (
    <div className="w-full bg-[#0b0b0c] shadow-[0_30px_60px_rgba(0,0,0,.45),0_0_0_1px_rgba(255,255,255,.1)]" style={{ padding: "2.2%", borderRadius: landscape ? "9% / 19%" : "15% / 7%" }}>
      <div
        ref={ref}
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: `${W} / ${H}`, borderRadius: landscape ? "7.6% / 16.5%" : "12.8% / 6%", background: L.background.base, isolation: "isolate", transform: "translateZ(0)", transition: EASE }}
      >
        {k > 0 && (
          <div style={{ position: "absolute", left: "50%", top: "50%", width: W, height: H, transform: `translate(-50%, -50%) scale(${cover})`, transformOrigin: "50% 50%", fontFamily: "system-ui, sans-serif" }}>
            <DeckScreen L={L} landscape={landscape} cells={cells} cellsKey={cellsKey} />
          </div>
        )}
      </div>
    </div>
  );
}
