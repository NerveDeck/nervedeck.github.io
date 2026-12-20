"use client";

// The phone app's screens, drawn for the site in a theme's phone look. Layouts come from the
// app itself (nervedeck-android): ModeMenu's chevron handle and the room it keeps free, DeckScreen's
// centred grid with the page dots under it, MouseScreen's `mouseLayout` (pad, Trackpad | Gyro
// switch, then the buttons at the bottom) and PresenterScreen's portrait stack. Everything is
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

// ── The mode menu's handle (components/ModeMenu.jsx) ─────────────────────────────────────────
const HANDLE_TOP = 58, HANDLE_LEFT = 22, CAPSULE_LONG = 64, CAPSULE_SHORT = 26, RESERVE_GAP = 4;
/** The room a mode screen keeps free for the handle: below it (portrait), right of it (landscape). */
export const RESERVE = { top: HANDLE_TOP + CAPSULE_SHORT + RESERVE_GAP, left: HANDLE_LEFT + CAPSULE_SHORT + RESERVE_GAP };
export const SCREEN = { w: 393, h: 852 };

export function ModeHandle({ L, landscape = false, W, H }: { L: PhoneLook; landscape?: boolean; W: number; H: number }) {
  const box = landscape ? abs(HANDLE_LEFT, H / 2 - CAPSULE_LONG / 2, CAPSULE_SHORT, CAPSULE_LONG) : abs(W / 2 - CAPSULE_LONG / 2, HANDLE_TOP, CAPSULE_LONG, CAPSULE_SHORT);
  const Icon = landscape ? ChevronRight : ChevronDown;
  return (
    <div style={{ ...box, borderRadius: CAPSULE_SHORT / 2, background: L.panel, boxShadow: `inset 0 0 0 1px ${L.line}`, opacity: 0.9, display: "grid", placeItems: "center", zIndex: 30, transition: EASE }}>
      <Icon size={18} color={L.text} strokeWidth={2.2} />
    </div>
  );
}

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
      <ModeHandle L={L} landscape={landscape} W={W} H={H} />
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

// ── Mouse (screens/MouseScreen.jsx `mouseLayout`, portrait) ───────────────────────────────────
type R = { x: number; y: number; w: number; h: number };
export function mouseLayout(w: number, h: number, gyro: boolean) {
  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(v)));
  const bh = clamp(h * 0.15, 64, 104);
  const padH = Math.max(0, h - bh - 40 - 2 * GAP);
  const sw: R = { x: 0, y: padH + GAP, w, h: 40 };
  if (!gyro) {
    const bw = (w - GAP) / 2;
    return { pad: { x: 0, y: 0, w, h: padH }, switch: sw, left: { x: 0, y: h - bh, w: bw, h: bh }, overlay: null as R | null, right: { x: w - bw, y: h - bh, w: bw, h: bh } };
  }
  const dw = clamp(w * 0.22, 64, 110);
  const bw = Math.max(0, (w - dw - 2 * GAP) / 2);
  return { pad: { x: 0, y: 0, w, h: padH }, switch: sw, left: { x: 0, y: h - bh, w: bw, h: bh }, overlay: { x: bw + GAP, y: h - bh, w: dw, h: bh } as R | null, right: { x: w - bw, y: h - bh, w: bw, h: bh } };
}
/** Where Mouse mode's surface sits on the screen (insets: none, immersive; 12 dp padding). */
export const MOUSE_CONTENT = { x: 12, y: Math.max(12, RESERVE.top), w: SCREEN.w - 24, h: SCREEN.h - Math.max(12, RESERVE.top) - 12 };

const TrackpadGlyph = ({ size, color }: { size: number; color: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="M2 14h20" /><path d="M12 14v6" /></svg>
);
const GyroGlyph = ({ size, color }: { size: number; color: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="10" height="18" x="7" y="3" rx="2" /><path d="M3 9a9 9 0 0 0 0 6" /><path d="M21 9a9 9 0 0 1 0 6" /></svg>
);
const OverlayGlyph = ({ size, color }: { size: number; color: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3" /><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /></svg>
);

/**
 * Mouse mode's surface, inside MOUSE_CONTENT. `at` is the switch thumb's place (0 Trackpad, 1 Gyro;
 * fractions while it slides); `down` the buttons held.
 */
export function MouseSurface({ L, at = 0, down = {} }: { L: PhoneLook; at?: number; down?: { left?: boolean; right?: boolean; overlay?: boolean } }) {
  const gyro = at >= 0.5;
  const z = mouseLayout(MOUSE_CONTENT.w, MOUSE_CONTENT.h, gyro);
  const swW = Math.min(z.switch.w, 280), half = (swW - 8) / 2;
  const btn = (r: R, on: boolean | undefined, children: ReactNode) => (
    <div style={{ ...abs(r.x, r.y, r.w, r.h), borderRadius: 18, background: on ? L.active : L.panel, boxShadow: `inset 0 0 0 1px ${on ? L.active : L.line}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, color: on ? L.onActive : L.text, fontSize: 15, fontWeight: 700, transition: EASE }}>
      {children}
    </div>
  );
  return (
    <div style={{ ...abs(MOUSE_CONTENT.x, MOUSE_CONTENT.y, MOUSE_CONTENT.w, MOUSE_CONTENT.h) }}>
      <div style={{ ...abs(z.pad.x, z.pad.y, z.pad.w, z.pad.h), borderRadius: 22, background: L.panel, border: `1px ${gyro ? "dashed" : "solid"} ${gyro ? L.active : L.line}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, padding: 16, textAlign: "center", transition: EASE }}>
        {gyro ? <GyroGlyph size={26} color={L.active} /> : <TrackpadGlyph size={26} color={L.textFaint} />}
        <div style={{ color: L.textSoft, fontSize: 15, fontWeight: 700 }}>{gyro ? "Gyro on" : "Trackpad"}</div>
        <div style={{ color: L.textFaint, fontSize: 12, lineHeight: "18px", whiteSpace: "pre-line" }}>
          {gyro ? "Turn the phone to aim · rotation is locked\nThe touchpad still works: tap, drag, two-finger scroll" : "Tap = click · tap then drag = drag\nTwo fingers: tap = right click, drag = scroll"}
        </div>
      </div>
      <div style={{ ...abs(z.switch.x + (z.switch.w - swW) / 2, z.switch.y, swW, 40), borderRadius: 20, background: L.panel, boxShadow: `inset 0 0 0 1px ${L.line}`, transition: EASE }}>
        <div style={{ ...abs(4 + at * half, 4, half, 32), borderRadius: 16, background: L.active, transition: EASE }} />
        {[["Trackpad", TrackpadGlyph], ["Gyro", GyroGlyph]].map(([name, G], i) => {
          const on = (i === 1) === gyro;
          const color = on ? L.onActive : L.textSoft;
          const Glyph = G as typeof TrackpadGlyph;
          return (
            <div key={name as string} style={{ ...abs(4 + i * half, 4, half, 32), display: "flex", alignItems: "center", justifyContent: "center", gap: 6, color, fontSize: 13, fontWeight: 700 }}>
              <Glyph size={16} color={color} />
              {name as string}
            </div>
          );
        })}
      </div>
      {btn(z.left, down.left, "Left")}
      {z.overlay && btn(z.overlay, down.overlay, <><OverlayGlyph size={26} color={down.overlay ? L.onActive : L.text} /><span style={{ fontSize: 12 }}>Overlay</span></>)}
      {btn(z.right, down.right, "Right")}
    </div>
  );
}

export function MouseScreen({ L, gyro = false }: { L: PhoneLook; gyro?: boolean }) {
  return (
    <>
      <Backdrop L={L} />
      <ModeHandle L={L} W={SCREEN.w} H={SCREEN.h} />
      <MouseSurface L={L} at={gyro ? 1 : 0} />
    </>
  );
}

// ── Presenter (screens/PresenterScreen.jsx, portrait) ─────────────────────────────────────────
export function PresenterScreen({ L }: { L: PhoneLook }) {
  const top = RESERVE.top, x = 12, w = SCREEN.w - 24, bottom = SCREEN.h - 12;
  const header = 52, pair = 104, bar = 56, gap = 12;
  const nextH = bottom - top - header - pair - bar - 3 * gap;
  const panel: CSSProperties = { background: L.panel, boxShadow: `inset 0 0 0 1px ${L.line}`, transition: EASE };
  const SHOW: [string, LucideIcon][] = [["Start", Play], ["From here", StepForward], ["Blank", MonitorOff], ["End", Square]];
  return (
    <>
      <Backdrop L={L} />
      <ModeHandle L={L} W={SCREEN.w} H={SCREEN.h} />
      <div style={{ ...abs(x, top, w, header), display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ color: L.textFaint, fontSize: 11, fontWeight: 700, letterSpacing: 0.4 }}>Presenting on</div>
          <div style={{ color: L.text, fontSize: 16, fontWeight: 800 }}>Studio PC</div>
        </div>
        <div style={{ ...panel, height: 46, borderRadius: 23, display: "flex", alignItems: "center", gap: 8, paddingLeft: 7, paddingRight: 14 }}>
          <div style={{ width: 30, height: 30, borderRadius: 15, background: L.active, display: "grid", placeItems: "center" }}><Pause size={12} color={L.onActive} fill={L.onActive} /></div>
          <div style={{ color: L.text, fontSize: 20, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>12:04</div>
          <div style={{ color: L.textFaint, fontSize: 11, fontWeight: 700 }}>7:56 left</div>
        </div>
      </div>
      <div style={{ ...abs(x, top + header + gap, w, nextH), borderRadius: 32, background: L.active, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, color: L.onActive, transition: EASE }}>
        <ChevronRight size={88} strokeWidth={2} />
        <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 0.3 }}>Next</div>
        <div style={{ fontSize: 12, fontWeight: 600, opacity: 0.7, marginTop: 4 }}>or press volume down</div>
      </div>
      {(() => {
        const y = top + header + nextH + 2 * gap, half = (w - 12) / 2;
        return (
          <>
            <div style={{ ...abs(x, y, half, pair), ...panel, borderRadius: 26, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, color: L.text }}>
              <ChevronLeft size={36} />
              <div style={{ fontSize: 15, fontWeight: 800 }}>Previous</div>
            </div>
            <div style={{ ...abs(x + half + 12, y, half, pair), ...panel, borderRadius: 26, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
              <div style={{ width: 36, height: 36, borderRadius: 20, background: "rgba(229,72,77,0.14)", display: "grid", placeItems: "center" }}>
                <div style={{ width: 12, height: 12, borderRadius: 6, background: "#e5484d" }} />
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ color: L.text, fontSize: 15, fontWeight: 800 }}>Laser</div>
                <div style={{ color: L.textFaint, fontSize: 11.5, fontWeight: 600 }}>Hold and aim</div>
              </div>
            </div>
          </>
        );
      })()}
      <div style={{ ...abs(x, bottom - bar, w, bar), ...panel, borderRadius: 18, display: "flex", overflow: "hidden" }}>
        {SHOW.map(([label, Icon], i) => (
          <div key={label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, borderLeft: i ? `1px solid ${L.line}` : "none" }}>
            <Icon size={17} color={L.textSoft} />
            <div style={{ color: L.text, fontSize: 11.5, fontWeight: 700 }}>{label}</div>
          </div>
        ))}
      </div>
    </>
  );
}

// ── The phone ──────────────────────────────────────────────────────────────────────────────
/** A phone in a theme showing one mode, as wide as its container. */
export function ThemePhone({ theme, mode, landscape = false, cells, cellsKey }: { theme: string; mode: "deck" | "mouse" | "presenter"; landscape?: boolean; cells?: DeckCell[]; cellsKey?: string }) {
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
            {mode === "deck" ? <DeckScreen L={L} landscape={landscape} cells={cells} cellsKey={cellsKey} /> : mode === "mouse" ? <MouseScreen L={L} /> : <PresenterScreen L={L} />}
          </div>
        )}
      </div>
    </div>
  );
}
