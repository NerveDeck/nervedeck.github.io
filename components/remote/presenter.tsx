// Presenter mode: Next / Previous (or the volume keys), the gyro laser drawn by the PC on top of
// the slides, Blank, and the talk timer that buzzes at its marks. Drawn after the app's
// PresenterScreen (portrait).
import { ChevronLeft, ChevronRight, MonitorOff, Play, Square, StepForward } from "lucide-react";
import { Finger, Handle, PHONE_TOP, UI, abs, ease, pulse, seg, spline, track, within, type P } from "./parts";
import type { Frame } from "./types";

export const PRESENTER_DUR = 15;
export const presenterStill = 6.2;

const NEXT = [2.0, 12.4];
/** The second Next comes from the volume key. */
const VOLUME_AT = 12.4;
const BLANK = [9.6, 11.2];
const LASER = [4.0, 9.0];
/** Talk length and where the timer starts in the loop: it reaches 5:00 left at t = 14. */
const TALK = 20 * 60;
const START = 14 * 60 + 46;

const BARS = [0.3, 0.38, 0.46, 0.57, 0.7, 0.88];
const CHART = { x: 120, y: 150, w: 560, h: 280 };
const barX = (i: number) => CHART.x + 24 + i * 92;
const barTop = (i: number): P => [barX(i) + 30, CHART.y + CHART.h - BARS[i] * CHART.h];

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function laserAt(t: number): P {
  const pts: P[] = [[400, 360], ...BARS.map((_, i) => barTop(i)), [660, 110]];
  return spline(pts, ease(seg(t, LASER[0] + 0.2, LASER[1] - 0.3)));
}

export function presenterFrame(t: number): Frame {
  const s = track(t, [[NEXT[0], 0], [NEXT[0] + 0.55, 1], [NEXT[1], 1], [NEXT[1] + 0.55, 2]]);
  const laser = within(t, LASER[0], LASER[1]);
  const [lx, ly] = laserAt(t);
  const blank = seg(t, BLANK[0], BLANK[0] + 0.25) * (1 - seg(t, BLANK[1], BLANK[1] + 0.25));
  const grow = (i: number) => ease(seg(t, NEXT[0] + 0.5 + i * 0.09, NEXT[0] + 1.2 + i * 0.09));

  const slide = (i: number, children: React.ReactNode) => (
    <div key={i} style={{ position: "absolute", inset: 0, background: "#f5f5f7", color: "#1d1d1f", transform: `translateX(${(i - s) * 100}%)` }}>
      {children}
    </div>
  );
  const screen = (
    <>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#000" }}>
        {slide(
          0,
          <div style={{ position: "absolute", left: 70, top: 160 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: UI.accent }}>Q4 review</div>
            <div style={{ fontSize: 58, fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1.02, marginTop: 8 }}>The year the<br />remote grew up.</div>
          </div>,
        )}
        {slide(
          1,
          <>
            <div style={{ position: "absolute", left: 70, top: 48, fontSize: 32, fontWeight: 700, letterSpacing: "-0.03em" }}>Phones paired, per month</div>
            <div style={{ ...abs(CHART.x, CHART.y + CHART.h, CHART.w, 1.5), background: "#d2d2d7" }} />
            {BARS.map((b, i) => (
              <div key={i}>
                <div style={{ ...abs(barX(i), CHART.y + CHART.h - b * CHART.h * grow(i), 60, b * CHART.h * grow(i)), borderRadius: "8px 8px 0 0", background: i === BARS.length - 1 ? UI.accent : "#c7c7cc" }} />
                <div style={{ ...abs(barX(i), CHART.y + CHART.h + 10, 60), textAlign: "center", fontSize: 13, color: "#6e6e73" }}>{["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"][i]}</div>
              </div>
            ))}
          </>,
        )}
        {slide(
          2,
          <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center" }}>
            <div>
              <div style={{ fontSize: 60, fontWeight: 700, letterSpacing: "-0.035em" }}>Questions?</div>
              <div style={{ fontSize: 18, color: "#6e6e73", marginTop: 8 }}>Thank you.</div>
            </div>
          </div>,
        )}
        {/* The laser: the PC draws it over everything, so it lands on any app. */}
        {laser && (
          <>
            {[5, 4, 3, 2, 1].map((k) => {
              const [tx, ty] = laserAt(t - k * 0.035);
              return <div key={k} style={{ ...abs(tx - 6, ty - 6, 12, 12), borderRadius: "50%", background: UI.laser, opacity: 0.1 * (6 - k) }} />;
            })}
            <div style={{ ...abs(lx - 34, ly - 34, 68, 68), borderRadius: "50%", background: "radial-gradient(circle, rgba(255,59,48,.55), rgba(255,59,48,0) 65%)" }} />
            <div style={{ ...abs(lx - 8, ly - 8, 16, 16), borderRadius: "50%", background: "#fff", boxShadow: `0 0 0 3px ${UI.laser}, 0 0 14px 4px rgba(255,59,48,.8)` }} />
          </>
        )}
        <div style={{ position: "absolute", inset: 0, background: "#000", opacity: blank }} />
      </div>
    </>
  );

  // ── Phone ──
  const elapsed = START + t;
  const left = TALK - elapsed;
  const mark = t >= 14;
  const nextDown = NEXT.some((n) => pulse(t, n - 0.05, 0.3) > 0);
  const blankDown = BLANK.some((b) => pulse(t, b - 0.05, 0.25) > 0);
  const tiltOn = seg(t, LASER[0], LASER[0] + 0.3) * (1 - seg(t, LASER[1], LASER[1] + 0.4));
  const tilt = { x: (-(ly - 250) / 250) * 14 * tiltOn, y: ((lx - 400) / 400) * 20 * tiltOn };
  const shake = t >= 14 && t < 14.6 ? 1 - seg(t, 14, 14.6) : 0;

  const SHOW = [
    ["Start", Play],
    ["From here", StepForward],
    ["Blank", MonitorOff],
    ["End", Square],
  ] as const;

  // Laid out as the app's portrait PresenterScreen: header (52 dp), Next, Previous + Laser (104 dp),
  // the show bar (56 dp), 12 dp apart, between the handle's room and a 12 dp bottom margin.
  const X = 9, W = 282, TOP = PHONE_TOP, BOTTOM = 611;
  const HEAD = 39, PAIR = 78, BAR = 42, G = 9;
  const barY = BOTTOM - BAR, pairY = barY - G - PAIR, nextY = TOP + HEAD + G, nextH = pairY - G - nextY;
  const half = (W - G) / 2;
  const panel = { background: UI.surface, boxShadow: `inset 0 0 0 1px ${UI.line}` };

  const phone = (
    <>
      <Handle />
      <div style={{ ...abs(X, TOP, W, HEAD), display: "flex", alignItems: "center", gap: 9 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 0.3, color: UI.faint }}>Presenting on</div>
          <div style={{ fontSize: 13, fontWeight: 800, color: UI.text }}>Studio PC</div>
        </div>
        <div style={{ ...panel, height: 35, borderRadius: 18, display: "flex", alignItems: "center", gap: 6, paddingLeft: 5, paddingRight: 10, boxShadow: `inset 0 0 0 1px ${mark ? UI.accent : UI.line}` }}>
          <div style={{ width: 23, height: 23, borderRadius: 12, background: UI.accent, display: "grid", placeItems: "center" }}>
            <div style={{ display: "flex", gap: 2 }}>
              <div style={{ width: 2, height: 8, background: "#fff" }} />
              <div style={{ width: 2, height: 8, background: "#fff" }} />
            </div>
          </div>
          <div style={{ fontSize: 15, fontWeight: 800, color: UI.text, fontVariantNumeric: "tabular-nums" }}>{clock(elapsed)}</div>
          <div style={{ fontSize: 9, fontWeight: 700, color: mark ? UI.accent : UI.faint, fontVariantNumeric: "tabular-nums" }}>{clock(Math.ceil(left))} left</div>
        </div>
      </div>

      <div
        style={{
          ...abs(X, nextY, W, nextH),
          borderRadius: 24,
          background: nextDown ? "#3d9bff" : UI.accent,
          transform: `scale(${nextDown ? 0.985 : 1})`,
          transition: "transform .12s, background .12s",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
        }}
      >
        <ChevronRight size={66} strokeWidth={2} />
        <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: 0.3 }}>Next</div>
        <div style={{ fontSize: 9, fontWeight: 600, opacity: 0.7, marginTop: 3 }}>or press volume down</div>
      </div>

      <div style={{ ...abs(X, pairY, half, PAIR), ...panel, borderRadius: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, color: UI.text }}>
        <ChevronLeft size={27} />
        <div style={{ fontSize: 12, fontWeight: 800 }}>Previous</div>
      </div>
      <div style={{ ...abs(X + half + G, pairY, half, PAIR), ...panel, borderRadius: 20, background: laser ? UI.laser : UI.surface, boxShadow: laser ? "none" : panel.boxShadow, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, transition: "background .15s" }}>
        <div style={{ width: 27, height: 27, borderRadius: 15, display: "grid", placeItems: "center", background: laser ? "rgba(255,255,255,.22)" : "rgba(229,72,77,.14)" }}>
          <div style={{ width: 9, height: 9, borderRadius: 5, background: laser ? "#fff" : UI.laser, boxShadow: laser ? "0 0 8px #fff" : "none" }} />
        </div>
        <div style={{ textAlign: "center", lineHeight: 1.2 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: laser ? "#fff" : UI.text }}>{laser ? "Aiming" : "Laser"}</div>
          <div style={{ fontSize: 9, fontWeight: 600, color: laser ? "rgba(255,255,255,.8)" : UI.faint }}>{laser ? "Turn to aim" : "Hold and aim"}</div>
        </div>
      </div>

      <div style={{ ...abs(X, barY, W, BAR), ...panel, borderRadius: 14, display: "flex", overflow: "hidden" }}>
        {SHOW.map(([label, Icon], i) => {
          const on = label === "Blank" && blankDown;
          return (
            <div key={label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, background: on ? UI.accent : "transparent", borderLeft: i ? `1px solid ${UI.line}` : "none" }}>
              <Icon size={13} color={on ? "#fff" : UI.soft} />
              <div style={{ fontSize: 9, fontWeight: 700, color: on ? "#fff" : UI.text }}>{label}</div>
            </div>
          );
        })}
      </div>

      <Finger x={150} y={nextY + nextH / 2} o={within(t, NEXT[0] - 0.25, NEXT[0] + 0.35) ? 1 : 0} press={pulse(t, NEXT[0] - 0.05, 0.3)} />
      <Finger x={X + half + G + half / 2} y={pairY + PAIR / 2} o={seg(t, LASER[0] - 0.15, LASER[0]) * (1 - seg(t, LASER[1], LASER[1] + 0.15))} press={laser ? 1 : 0} />
      {BLANK.map((b) => (
        <Finger key={b} x={X + (W / 4) * 2.5} y={barY + BAR / 2} o={within(t, b - 0.25, b + 0.3) ? 1 : 0} press={pulse(t, b - 0.05, 0.25)} />
      ))}
    </>
  );

  return { screen, phone, tilt, shake, volume: within(t, VOLUME_AT - 0.15, VOLUME_AT + 0.2) };
}

