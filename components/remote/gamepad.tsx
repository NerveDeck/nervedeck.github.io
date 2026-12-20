// Gamepad mode: the phone held sideways is a virtual Xbox 360 pad (later a DualShock 4) on the PC.
// The ship follows the left stick, A / ✕ and RT fire, and each hit rumbles back in the hand.
// Drawn after the app's GamepadScreen (landscape).
import { Gamepad2 } from "lucide-react";
import type { CSSProperties } from "react";
import { Finger, Handle, Toast, UI, abs, clamp, ease, seg, track, within } from "./parts";
import type { Frame } from "./types";

export const GAMEPAD_DUR = 15;
export const gamepadStill = 8.72;

const SHIP_Y = 420;
const SHOT_SPEED = 800;
const SWITCH = 10.5; // the pad turns into a DualShock 4 here
const FIRES = [2.6, 5.15, 13.05];
const BURST = [8.0, 9.0];
const BURST_FIRES = Array.from({ length: 7 }, (_, i) => BURST[0] + 0.05 + i * 0.14);
const TARGETS = [
  { x: 250, y: 130, in: 0.3 },
  { x: 560, y: 170, in: 2.8 },
  { x: 400, y: 110, in: 5.6 },
  { x: 300, y: 150, in: 10.0 },
];
const shipX = (t: number) =>
  track(t, [[0.6, 400], [2.0, 250], [3.6, 250], [4.8, 560], [6.0, 560], [7.4, 400], [10.9, 400], [12.4, 300]]);

type Shot = { at: number; x: number; hit: number | null; target: number | null };
/** Every shot in the loop, worked out once: where it flies and what (and when) it hits. */
const SHOTS: Shot[] = (() => {
  const out: Shot[] = [];
  const dead = new Map<number, number>();
  for (const at of [...FIRES, ...BURST_FIRES].sort((a, b) => a - b)) {
    const x = shipX(at);
    let hit: number | null = null, target: number | null = null;
    TARGETS.forEach((g, i) => {
      if (target !== null || Math.abs(g.x - x) > 28) return;
      const when = at + (SHIP_Y - g.y) / SHOT_SPEED;
      if (when < g.in || (dead.has(i) && dead.get(i)! <= when)) return;
      hit = when;
      target = i;
    });
    if (target !== null && hit !== null) dead.set(target, hit);
    out.push({ at, x, hit, target });
  }
  return out;
})();
const HITS = TARGETS.map((_, i) => SHOTS.find((s) => s.target === i)?.hit ?? Infinity);

/** Stars, placed once (a fixed seed, so the server and the browser draw the same sky). */
const STARS = Array.from({ length: 70 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 127.1 + n * 311.7) * 43758.5453) % 1 + 1) % 1;
  return { x: r(1) * 800, y: r(2) * 500, s: 0.6 + r(3) * 1.8, v: 18 + r(4) * 50 };
});

const FACE = {
  xbox: { A: ["A", "#3fb950"], B: ["B", "#f85149"], X: ["X", "#58a6ff"], Y: ["Y", "#e3b341"], sh: ["LT", "LB", "RB", "RT"], menu: ["Back", "Start"], name: "Xbox 360" },
  ds4: { A: ["✕", "#7aa2ff"], B: ["○", "#ff6b6b"], X: ["□", "#e07bd6"], Y: ["△", "#4fd1a5"], sh: ["L2", "L1", "R1", "R2"], menu: ["Share", "Options"], name: "DualShock 4" },
} as const;

export function gamepadFrame(t: number): Frame {
  const x = shipX(t);
  const vx = (shipX(t + 0.04) - shipX(t - 0.04)) / 0.08;
  const stick = clamp(vx / 260, -1, 1);
  const rt = track(t, [[BURST[0] - 0.1, 0], [BURST[0], 1], [BURST[1], 1], [BURST[1] + 0.12, 0]]);
  const aDown = FIRES.some((f) => within(t, f - 0.04, f + 0.16));
  const score = HITS.filter((h) => t >= h).length * 100;
  const shake = Math.max(0, ...HITS.map((h) => (within(t, h, h + 0.35) ? 1 - (t - h) / 0.35 : 0)));
  const kind = t < SWITCH ? FACE.xbox : FACE.ds4;

  const screen = (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "radial-gradient(ellipse at 50% 120%, #1a2a5a 0%, #0a1026 55%, #05070f 100%)" }}>
      {STARS.map((s, i) => (
        <div key={i} style={{ ...abs(s.x, (s.y + t * s.v) % 500, s.s, s.s), borderRadius: 99, background: "#fff", opacity: 0.35 + s.s / 4 }} />
      ))}
      {/* Drones */}
      {TARGETS.map((g, i) => {
        const o = seg(t, g.in, g.in + 0.4);
        if (o <= 0 || t >= HITS[i]) return null;
        const bob = Math.sin(t * 2.4 + i) * 6;
        return (
          <svg key={i} width="54" height="40" viewBox="0 0 54 40" style={{ ...abs(g.x - 27, g.y - 20 + bob), opacity: o }}>
            <path d="M27 4l12 8v10l-12 8-12-8V12z" fill="#2b3566" stroke="#8fa6ff" strokeWidth="2" />
            <path d="M15 17H3M39 17h12" stroke="#8fa6ff" strokeWidth="2" strokeLinecap="round" />
            <circle cx="27" cy="17" r="4" fill="#ff7a59" />
          </svg>
        );
      })}
      {/* Shots */}
      {SHOTS.map((s, i) => {
        if (t < s.at) return null;
        const y = SHIP_Y - 18 - (t - s.at) * SHOT_SPEED;
        if (y < -20 || (s.hit !== null && t >= s.hit)) return null;
        return <div key={i} style={{ ...abs(s.x - 2, y, 4, 18), borderRadius: 2, background: "linear-gradient(#fff, #7fd0ff)", boxShadow: "0 0 8px #7fd0ff" }} />;
      })}
      {/* Hits */}
      {TARGETS.map((g, i) => {
        const p = seg(t, HITS[i], HITS[i] + 0.6);
        if (p <= 0 || p >= 1) return null;
        return (
          <div key={i}>
            <div style={{ ...abs(g.x - 40 * p - 10, g.y - 40 * p - 10, 80 * p + 20, 80 * p + 20), borderRadius: "50%", border: "3px solid #ffb86b", opacity: 1 - p }} />
            {Array.from({ length: 8 }, (_, k) => {
              const a = (k / 8) * Math.PI * 2;
              return <div key={k} style={{ ...abs(g.x + Math.cos(a) * 60 * ease(p) - 3, g.y + Math.sin(a) * 60 * ease(p) - 3, 6, 6), borderRadius: 2, background: "#ffd27a", opacity: 1 - p }} />;
            })}
          </div>
        );
      })}
      {/* Ship, banking into the turn */}
      <svg width="56" height="56" viewBox="0 0 56 56" style={{ ...abs(x - 28, SHIP_Y - 28), transform: `rotate(${stick * 14}deg)` }}>
        <path d="M28 4l16 40-16-8-16 8z" fill="#e8eeff" stroke="#9fb6ff" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M28 14l5 16h-10z" fill={UI.accent} />
        <path d="M22 44l6 8 6-8" fill={rt > 0.5 ? "#ffd27a" : "#7fd0ff"} opacity=".9" />
      </svg>
      <div style={{ ...abs(18, 14), fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 700, color: "#cfe0ff", letterSpacing: "0.08em" }}>SCORE {String(score).padStart(4, "0")}</div>
      <Toast t={t} from={0.2} to={2.6} top icon={<Gamepad2 size={16} color="#fff" />} title="Xbox 360 Controller" body="connected" />
      <Toast t={t} from={SWITCH} to={12.8} top icon={<Gamepad2 size={16} color="#fff" />} title="DualShock 4" body="connected" />
    </div>
  );

  // ── Phone (620 × 300) ──
  const face = (key: "A" | "B" | "X" | "Y", cx: number, cy: number, down = false) => {
    const [label, color] = kind[key];
    return (
      <div key={key} style={{ ...abs(cx - 22, cy - 22, 44, 44), borderRadius: 99, display: "grid", placeItems: "center", fontSize: 17, fontWeight: 800, color: down ? "#0f1013" : color, background: down ? color : "rgba(255,255,255,.06)", boxShadow: `inset 0 0 0 2px ${color}`, transform: `scale(${down ? 0.92 : 1})` }}>
        {label}
      </div>
    );
  };
  const shoulder = (label: string, x0: number): CSSProperties & { label: string } => ({ label, ...abs(x0, 12, 88, 34) });
  const sh = kind.sh;
  const shoulders = [shoulder(sh[0], 34), shoulder(sh[1], 128), shoulder(sh[2], 404), shoulder(sh[3], 498)];
  const stickX = 130 + stick * 26;

  const phone = (
    <>
      <Handle side="left" />
      {shoulders.map((s, i) => {
        const fill = i === 3 ? rt : 0;
        return (
          <div key={i} style={{ ...s, borderRadius: 12, overflow: "hidden", background: UI.surface, boxShadow: `inset 0 0 0 1px ${UI.line}` }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: UI.accent }} />
            <div style={{ position: "relative", height: "100%", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 700, color: fill > 0.5 ? "#fff" : UI.soft }}>{s.label}</div>
          </div>
        );
      })}
      {/* Left stick */}
      <div style={{ ...abs(130 - 60, 170 - 60, 120, 120), borderRadius: 99, background: UI.surface, boxShadow: `inset 0 0 0 1px ${UI.line}` }} />
      <div style={{ ...abs(stickX - 30, 170 - 30, 60, 60), borderRadius: 99, background: "radial-gradient(circle at 40% 35%, #44454d, #2a2b31)", boxShadow: "0 4px 12px rgba(0,0,0,.5), inset 0 0 0 1.5px rgba(255,255,255,.1)" }} />
      {/* D-pad */}
      {[[0, -1], [0, 1], [-1, 0], [1, 0]].map(([dx, dy], i) => (
        <div key={i} style={{ ...abs(250 + dx * 26 - 13, 236 + dy * 26 - 13, 26, 26), borderRadius: 6, background: UI.surface2 }} />
      ))}
      {/* Menu buttons and the pad's name */}
      <div style={{ ...abs(250, 96, 120), display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: UI.soft, padding: "4px 8px", borderRadius: 99, background: UI.surface }}>{kind.menu[0]}</div>
        <div style={{ width: 26, height: 26, borderRadius: 99, background: UI.surface2, boxShadow: `inset 0 0 0 1.5px ${t < SWITCH ? "#3fb950" : "#7aa2ff"}` }} />
        <div style={{ fontSize: 10, fontWeight: 700, color: UI.soft, padding: "4px 8px", borderRadius: 99, background: UI.surface }}>{kind.menu[1]}</div>
      </div>
      <div style={{ ...abs(230, 132, 160), textAlign: "center", fontSize: 11, color: UI.faint, fontWeight: 600 }}>{kind.name}</div>
      {/* Right stick */}
      <div style={{ ...abs(380 - 42, 236 - 42, 84, 84), borderRadius: 99, background: UI.surface, boxShadow: `inset 0 0 0 1px ${UI.line}` }} />
      <div style={{ ...abs(380 - 22, 236 - 22, 44, 44), borderRadius: 99, background: "radial-gradient(circle at 40% 35%, #44454d, #2a2b31)" }} />
      {/* Face buttons */}
      {face("Y", 520, 104)}
      {face("X", 474, 150)}
      {face("B", 566, 150)}
      {face("A", 520, 196, aDown)}

      <Finger x={stickX} y={170} o={Math.abs(stick) > 0.04 ? 1 : 0} />
      <Finger x={520} y={196} o={FIRES.some((f) => within(t, f - 0.2, f + 0.3)) ? 1 : 0} press={aDown ? 1 : 0} />
      <Finger x={542} y={30} o={seg(t, BURST[0] - 0.25, BURST[0] - 0.1) * (1 - seg(t, BURST[1] + 0.1, BURST[1] + 0.25))} press={rt} />
    </>
  );

  return { screen, phone, shake };
}
