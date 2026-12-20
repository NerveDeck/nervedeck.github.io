// Keyboard mode: the phone's own keyboard types; NerveDeck only adds the PC keys above it
// (Nav / F-keys / Numpad panels and Ctrl, Win, Alt, Shift that chord with typed letters).
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { Handle, PhoneSegments, Toast, UI, Wallpaper, Window, abs, ease, lerp, seg, track, within } from "./parts";
import type { Frame } from "./types";

export const KEYBOARD_DUR = 13;
export const keyboardStill = 5.75;

const TEXT = "ship it on friday";
const T0 = 0.7;
const STEP = 0.2;
const SAVE = 5.6;
const F11 = [8.1, 10.9];

// The phone keyboard's letter rows, laid out in phone pixels (300 wide).
const KB = { x: 0, y: 372, w: 300, h: 248 };
const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
const KW = 26.2, KH = 40, GAP = 3.4;
function keyRect(ch: string): [number, number] | null {
  for (let r = 0; r < ROWS.length; r++) {
    const i = ROWS[r].indexOf(ch);
    if (i < 0) continue;
    const n = ROWS[r].length;
    const rowW = n * KW + (n - 1) * GAP;
    const x0 = (KB.w - rowW) / 2;
    return [x0 + i * (KW + GAP), KB.y + 12 + r * (KH + 10)];
  }
  if (ch === " ") return [0, 0];
  return null;
}

/** Which key is down at time t, if any. */
function downKey(t: number): string | null {
  for (let i = 0; i < TEXT.length; i++) if (within(t, T0 + i * STEP, T0 + i * STEP + 0.13)) return TEXT[i];
  if (within(t, SAVE, SAVE + 0.15)) return "s";
  return null;
}

export function keyboardFrame(t: number): Frame {
  const typed = TEXT.slice(0, Math.max(0, Math.min(TEXT.length, Math.floor((t - T0) / STEP) + 1)));
  const edited = t >= T0 && t < SAVE;
  const full = track(t, [[F11[0], 0], [F11[0] + 0.45, 1], [F11[1], 1], [F11[1] + 0.45, 0]]);
  const win = { x: lerp(130, 0, full), y: lerp(46, 0, full), w: lerp(540, 800, full), h: lerp(400, 500, full) };
  const caretOn = Math.floor(t * 2.2) % 2 === 0 || within(t, T0, T0 + TEXT.length * STEP);
  const ctrl = within(t, 5.0, SAVE + 0.15);
  const down = downKey(t);

  const line = (txt: ReactNode, c = "#c7c7cc", w = 400) => <div style={{ fontSize: 15, lineHeight: "26px", color: c, maxWidth: w }}>{txt}</div>;
  const screen = (
    <>
      <Wallpaper />
      <Window {...win} z={2} title={<span>Release notes.txt{edited && <span style={{ color: "#8e8e93", fontWeight: 500 }}> — Edited</span>}</span>}>
        <div style={{ padding: "18px 26px", fontFamily: "var(--font-mono)" }}>
          {line(<span style={{ color: "#f5f5f7", fontWeight: 700 }}>## 0.5.0</span>)}
          {line("- Phone remote: five modes")}
          {line("- Gyro pointer opens the overlay")}
          {line(
            <>
              - <span style={{ color: "#f5f5f7" }}>{typed}</span>
              <span style={{ display: "inline-block", width: 2, height: 18, marginLeft: 1, verticalAlign: -3, background: UI.accent, opacity: caretOn ? 1 : 0 }} />
            </>,
          )}
        </div>
        {/* Saved: a small pill under the title bar. */}
        {seg(t, SAVE, SAVE + 0.2) * (1 - seg(t, 7.0, 7.3)) > 0 && (
          <div
            style={{
              position: "absolute",
              top: 10,
              left: "50%",
              transform: `translateX(-50%) translateY(${(1 - ease(seg(t, SAVE, SAVE + 0.25))) * -10}px)`,
              opacity: seg(t, SAVE, SAVE + 0.2) * (1 - seg(t, 7.0, 7.3)),
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "5px 12px",
              borderRadius: 99,
              background: "rgba(48,209,88,.16)",
              color: "#30d158",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <Check size={13} strokeWidth={3} /> Saved
          </div>
        )}
      </Window>
      <Toast t={t} from={F11[0] + 0.5} to={F11[0] + 2.1} top icon={<span style={{ fontSize: 10, fontWeight: 800, color: "#fff" }}>F11</span>} title="Full screen" body="from the phone's F-keys" />
    </>
  );

  // ── Phone ──
  const panel = t < 7.0 ? 0 : 1;
  const panelAt = ease(seg(t, 6.85, 7.15));
  const pk = (label: string, x: number, y: number, w: number, h: number, on = false) => (
    <div key={label + x + y} style={{ ...abs(x, y, w, h), borderRadius: 10, display: "grid", placeItems: "center", fontSize: 13, fontWeight: 600, background: on ? UI.accent : UI.surface, color: on ? "#fff" : UI.text, boxShadow: `inset 0 0 0 1px ${UI.line}` }}>
      {label}
    </div>
  );
  const nav = (
    <>
      {["Esc", "Tab", "Ins", "Del", "Home", "End", "PgUp", "PgDn"].map((k, i) => pk(k, 16 + (i % 4) * 68, 120 + Math.floor(i / 4) * 46, 62, 40))}
      {pk("↑", 119, 216, 62, 40)}
      {pk("←", 51, 262, 62, 40)}
      {pk("↓", 119, 262, 62, 40)}
      {pk("→", 187, 262, 62, 40)}
    </>
  );
  const fkeys = (
    <>
      {Array.from({ length: 12 }, (_, i) => {
        const on = F11.some((f) => within(t, f - 0.05, f + 0.15)) && i === 10;
        return pk(`F${i + 1}`, 16 + (i % 4) * 68, 120 + Math.floor(i / 4) * 62, 62, 54, on);
      })}
    </>
  );
  const mods = ["Ctrl", "Win", "Alt", "Shift"];

  const phone = (
    <>
      <Handle />
      <PhoneSegments x={20} y={72} w={260} items={["Nav", "F-keys", "Numpad"]} at={panelAt} />
      <div style={{ opacity: panel === 0 ? 1 - seg(t, 6.9, 7.05) : 0 }}>{nav}</div>
      <div style={{ opacity: panel === 1 ? seg(t, 7.0, 7.2) : 0 }}>{fkeys}</div>
      {mods.map((m, i) => {
        const on = m === "Ctrl" && ctrl;
        return (
          <div key={m} style={{ ...abs(16 + i * 68, 318, 62, 40), borderRadius: 10, display: "grid", placeItems: "center", fontSize: 13, fontWeight: 700, background: on ? UI.accent : "transparent", color: on ? "#fff" : UI.soft, boxShadow: on ? "none" : `inset 0 0 0 1.2px ${UI.line}` }}>
            {m}
          </div>
        );
      })}

      {/* The phone's own keyboard: drawn the way a phone draws it, because it is the phone's. */}
      <div style={{ ...abs(KB.x, KB.y, KB.w, KB.h), background: "#1b1b1f", borderTop: "1px solid rgba(255,255,255,.06)" }} />
      {ROWS.map((row) =>
        [...row].map((ch) => {
          const [x, y] = keyRect(ch)!;
          const on = down === ch;
          return (
            <div key={ch} style={{ ...abs(x, y, KW, KH), borderRadius: 6, display: "grid", placeItems: "center", fontSize: 16, color: "#e5e5ea", background: on ? "#4a4a52" : "#2e2e34", boxShadow: "0 1px 0 rgba(0,0,0,.5)" }}>
              {ch}
            </div>
          );
        }),
      )}
      <div style={{ ...abs(10, KB.y + 112, 38, KH), borderRadius: 6, background: "#3a3a41", display: "grid", placeItems: "center", color: "#e5e5ea", fontSize: 15 }}>⇧</div>
      <div style={{ ...abs(252, KB.y + 112, 38, KH), borderRadius: 6, background: "#3a3a41", display: "grid", placeItems: "center", color: "#e5e5ea", fontSize: 14 }}>⌫</div>
      <div style={{ ...abs(10, KB.y + 162, 52, KH), borderRadius: 6, background: "#3a3a41", display: "grid", placeItems: "center", color: "#e5e5ea", fontSize: 12 }}>?123</div>
      <div style={{ ...abs(68, KB.y + 162, 164, KH), borderRadius: 6, background: down === " " ? "#4a4a52" : "#2e2e34" }} />
      <div style={{ ...abs(238, KB.y + 162, 52, KH), borderRadius: 6, background: UI.accent, display: "grid", placeItems: "center", color: "#fff", fontSize: 15 }}>⏎</div>
      {/* The key pop-up over the letter under the finger. */}
      {down && down !== " " && (() => {
        const [x, y] = keyRect(down)!;
        return (
          <div style={{ ...abs(x - 8, y - 52, KW + 16, 50), borderRadius: 10, background: "#4a4a52", display: "grid", placeItems: "center", fontSize: 24, color: "#fff", boxShadow: "0 6px 16px rgba(0,0,0,.45)", zIndex: 5 }}>
            {down}
          </div>
        );
      })()}
    </>
  );

  return { screen, phone };
}
