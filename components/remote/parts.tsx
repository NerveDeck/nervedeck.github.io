// Drawing parts and timing helpers for the phone-remote modes section (sections/remote-modes.tsx).
// Every scene is a pure function of its time `t` in seconds, so the phone and the computer stay in
// step by construction: nothing here keeps state.
import type { CSSProperties, ReactNode } from "react";

// ── Timing ───────────────────────────────────────────────────────────────────────────────────
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** 0 → 1 as t goes from a to b. */
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
export const within = (t: number, a: number, b: number) => t >= a && t < b;
/** Up for `len` seconds after `at`, with a soft edge: a press, a flash. */
export const pulse = (t: number, at: number, len = 0.2) => (within(t, at, at + len) ? 1 - seg(t, at + len * 0.6, at + len) : 0);

export type P = [number, number];
/** A value that eases from key to key: [[time, value], …]. */
export function track(t: number, keys: [number, number][]) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, va] = keys[i];
    const [b, vb] = keys[i + 1];
    if (t <= b) return lerp(va, vb, ease(seg(t, a, b)));
  }
  return keys[keys.length - 1][1];
}
/** A point that eases from key to key: [[time, x, y], …]. */
export function track2(t: number, keys: [number, number, number][]): P {
  return [track(t, keys.map((k) => [k[0], k[1]])), track(t, keys.map((k) => [k[0], k[2]]))];
}
/** A smooth curve through points (Catmull-Rom), u from 0 to 1. For hand-held motion. */
export function spline(points: P[], u: number): P {
  const n = points.length - 1;
  const f = clamp(u) * n;
  const i = Math.min(n - 1, Math.floor(f));
  const s = f - i;
  const p0 = points[Math.max(0, i - 1)], p1 = points[i], p2 = points[i + 1], p3 = points[Math.min(n, i + 2)];
  const c = (k: 0 | 1) =>
    0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * s + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * s * s + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * s * s * s);
  return [c(0), c(1)];
}

// ── Phone UI colours: the app's dark deck theme ────────────────────────────────────────────────
export const UI = {
  bg: "#0f1013",
  surface: "#1d1e23",
  surface2: "#26272d",
  line: "rgba(255,255,255,0.08)",
  text: "#f2f2f4",
  soft: "#9a9aa3",
  faint: "#5d5e66",
  accent: "#0a84ff",
  laser: "#ff3b30",
};

const abs = (x: number, y: number, w?: number, h?: number): CSSProperties => ({ position: "absolute", left: x, top: y, width: w, height: h });
export { abs };

// ── Bits drawn on the computer's screen ────────────────────────────────────────────────────────
/** The pointer, tip at (x, y). */
export function Cursor({ x, y, o = 1 }: { x: number; y: number; o?: number }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" style={{ ...abs(x - 5, y - 3), opacity: o, filter: "drop-shadow(0 2px 3px rgba(0,0,0,.45))", zIndex: 30 }}>
      <path d="M5 3l13.5 9-6.2 1.1 3.7 7-2.7 1.4-3.7-7.1L5 18.6z" fill="#fff" stroke="#000" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

/** A click: a ring that opens out and fades. `p` is 0…1 through it. */
export function Ripple({ x, y, p, color = "#fff", size = 40 }: { x: number; y: number; p: number; color?: string; size?: number }) {
  if (p <= 0 || p >= 1) return null;
  const s = size * (0.3 + p);
  return <div style={{ ...abs(x - s / 2, y - s / 2, s, s), borderRadius: "50%", border: `2px solid ${color}`, opacity: 1 - p, zIndex: 29 }} />;
}

export function Wallpaper() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/playground-wallpaper.jpg" alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-black/15" />
    </>
  );
}

/** An app window, OS-neutral: a title bar and a body. */
export function Window({ x, y, w, h, title, children, z = 1 }: { x: number; y: number; w: number; h: number; title: ReactNode; children: ReactNode; z?: number }) {
  return (
    <div
      style={{ ...abs(x, y, w, h), zIndex: z, borderRadius: 10, background: "#1c1c1e", boxShadow: "0 18px 50px rgba(0,0,0,.45), 0 0 0 .5px rgba(255,255,255,.14)", overflow: "hidden" }}
    >
      <div style={{ height: 30, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: "#c7c7cc", background: "#232325", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
        {title}
      </div>
      <div style={{ position: "absolute", top: 30, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>{children}</div>
    </div>
  );
}

/** A notification sliding in at the bottom right (or the top right). */
export function Toast({ t, from, to, icon, title, body, top = false }: { t: number; from: number; to: number; icon: ReactNode; title: string; body?: string; top?: boolean }) {
  const p = seg(t, from, from + 0.35) * (1 - seg(t, to - 0.3, to));
  if (p <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        right: 16,
        [top ? "top" : "bottom"]: 16,
        zIndex: 40,
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 14px 10px 10px",
        borderRadius: 14,
        background: "rgba(30,30,32,.88)",
        backdropFilter: "blur(14px)",
        boxShadow: "0 10px 30px rgba(0,0,0,.45), 0 0 0 .5px rgba(255,255,255,.12)",
        color: "#f5f5f7",
        opacity: p,
        transform: `translateX(${(1 - easeOut(p)) * 40}px)`,
      }}
    >
      <div style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: 9, background: UI.accent }}>{icon}</div>
      <div style={{ lineHeight: 1.25 }}>
        <div style={{ fontSize: 13, fontWeight: 600 }}>{title}</div>
        {body && <div style={{ fontSize: 11.5, color: "#a1a1a6" }}>{body}</div>}
      </div>
    </div>
  );
}

// ── Bits drawn on the phone ──────────────────────────────────────────────────────────────────
/** A fingertip resting on the glass. */
export function Finger({ x, y, o = 1, press = 0 }: { x: number; y: number; o?: number; press?: number }) {
  if (o <= 0) return null;
  const s = 44 * (1 - press * 0.12);
  return (
    <div
      style={{
        ...abs(x - s / 2, y - s / 2, s, s),
        borderRadius: "50%",
        background: "radial-gradient(circle at 50% 45%, rgba(255,255,255,.42), rgba(255,255,255,.16) 60%, rgba(255,255,255,.06))",
        boxShadow: "0 0 0 1.5px rgba(255,255,255,.5), 0 6px 18px rgba(0,0,0,.35)",
        opacity: o,
        zIndex: 20,
        pointerEvents: "none",
      }}
    />
  );
}

/**
 * The mode menu's handle (the app's ModeMenu.jsx): a 64 × 26 dp capsule 58 dp from the top
 * (portrait) or 22 dp from the left edge (landscape), chevron pointing inwards. The phone here is
 * drawn at 300 px for the app's 393 dp, so 0.75 px a dp; content starts below it (`PHONE_TOP`).
 */
export const DP = 0.75;
/** Where a mode's content starts: under the handle (portrait), right of it (landscape). */
export const PHONE_TOP = Math.round((58 + 26 + 4) * DP);
export const PHONE_LEFT = Math.round((22 + 26 + 4) * DP);
export function Handle({ side = "top" }: { side?: "top" | "left" }) {
  const long = 64 * DP, short = 26 * DP;
  const style: CSSProperties =
    side === "top"
      ? { position: "absolute", top: 58 * DP, left: "50%", marginLeft: -long / 2, width: long, height: short }
      : { position: "absolute", left: 22 * DP, top: "50%", marginTop: -long / 2, width: short, height: long };
  return (
    <div style={{ ...style, display: "grid", placeItems: "center", borderRadius: short / 2, background: "#0d0d0f", boxShadow: `inset 0 0 0 1px ${UI.line}`, opacity: 0.9, zIndex: 30 }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={UI.text} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ transform: side === "left" ? "rotate(-90deg)" : undefined }}>
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );
}

/** A two- or three-way switch on the phone, its thumb at a fractional index so it can slide. */
export function PhoneSegments({ x, y, w, h = 36, items, at }: { x: number; y: number; w: number; h?: number; items: string[]; at: number }) {
  const cw = (w - 6) / items.length;
  return (
    <div style={{ ...abs(x, y, w, h), borderRadius: 12, background: UI.surface, padding: 3 }}>
      <div style={{ ...abs(3 + at * cw, 3, cw, h - 6), borderRadius: 9, background: UI.surface2, boxShadow: "0 1px 3px rgba(0,0,0,.4)" }} />
      <div style={{ position: "relative", display: "flex", height: "100%" }}>
        {items.map((it, i) => (
          <div key={it} style={{ flex: 1, display: "grid", placeItems: "center", fontSize: 13, fontWeight: 600, color: Math.round(at) === i ? UI.text : UI.soft }}>
            {it}
          </div>
        ))}
      </div>
    </div>
  );
}
