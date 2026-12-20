// Mouse mode: Trackpad (glide, tap, two-finger scroll), then Gyro (point the phone) and the Overlay
// button opening NerveDeck's overlay at the pointer.
import { Disc3, MicOff, Smartphone, SquareDashedMousePointer } from "lucide-react";
import remoteOverlay from "@/lib/remote-overlay.generated.json";
import type { ReactNode } from "react";
import { mouseLayout } from "@/components/phone/screens";
import { Cursor, DP, Finger, Handle, PHONE_TOP, Ripple, Toast, UI, Wallpaper, Window, abs, ease, lerp, pulse, seg, spline, track, track2, within, type P } from "./parts";
import type { Frame } from "./types";

const WIN = { x: 150, y: 46, w: 520, h: 392 };
/** The Follow button's centre on screen. */
const FOLLOW: P = [WIN.x + 412 + 46, WIN.y + 30 + 20 + 14];
const OVERLAY: P = [330, 250];
/**
 * The overlay the Overlay button opens: stills of the real one (scripts/remote-overlay.mjs) on a voice-chat
 * ring, at rest and with the pointer on Mute, shown at OVERLAY_SIZE. MUTE is where Mute is on screen.
 */
const OVERLAY_SIZE = 240;
const DK = OVERLAY_SIZE / remoteOverlay.size;
const MUTE: P = [OVERLAY[0] + (remoteOverlay.mute[0] - remoteOverlay.center[0]) * DK, OVERLAY[1] + (remoteOverlay.mute[1] - remoteOverlay.center[1]) * DK];
const GYRO: P[] = [[410, 300], [610, 205], [540, 390], [235, 330], [300, 170], OVERLAY];

export const MOUSE_DUR = 15;

function pointer(t: number): P {
  if (t < 2.3) {
    // Glide to the button, on a curve a finger would draw.
    const u = ease(seg(t, 0.3, 2.2));
    const [x0, y0] = [420, 330];
    const bulge = Math.sin(Math.PI * u) * 46;
    return [lerp(x0, FOLLOW[0], u) + bulge * 0.4, lerp(y0, FOLLOW[1], u) + bulge];
  }
  if (t < 7.4) return track2(t, [[2.9, ...FOLLOW], [3.7, 410, 300]]);
  if (t < 11.2) return spline(GYRO, seg(t, 7.4, 11.1));
  // On the overlay: drift to Mute, then rest on it.
  return track2(t, [[11.5, ...OVERLAY], [12.3, ...MUTE]]);
}

export function mouseFrame(t: number): Frame {
  const [cx, cy] = pointer(t);
  const gyro = t >= 7.0;
  const following = t >= 2.42;
  const scroll = track(t, [[4.2, 0], [6.4, 190]]);
  const overlayOpen = seg(t, 11.3, 11.55) * (1 - seg(t, 12.95, 13.25));
  const picked = t >= 12.2 && t < 13.25;
  const tiltOn = seg(t, 7.1, 7.6) * (1 - seg(t, 13.0, 13.6));
  const tilt = { x: (-(cy - 250) / 250) * 15 * tiltOn, y: ((cx - 420) / 400) * 22 * tiltOn };

  const screen = (
    <>
      <Wallpaper />
      <Window {...WIN} title="Field notes">
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${-scroll}px)` }}>
          <div style={{ ...abs(24, 20), display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 99, background: "linear-gradient(135deg,#f6a35c,#e0567a)" }} />
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: "#f5f5f7" }}>Mara Lind</div>
              <div style={{ fontSize: 11, color: "#8e8e93" }}>6 min read</div>
            </div>
          </div>
          <div
            style={{
              ...abs(412, 20, 92, 28),
              display: "grid",
              placeItems: "center",
              borderRadius: 99,
              fontSize: 12,
              fontWeight: 600,
              background: following ? UI.accent : "transparent",
              color: following ? "#fff" : "#f5f5f7",
              boxShadow: following ? "none" : "inset 0 0 0 1.2px rgba(255,255,255,.35)",
              transform: `scale(${1 - pulse(t, 2.38, 0.22) * 0.06})`,
            }}
          >
            {following ? "Following" : "Follow"}
          </div>
          <div style={{ ...abs(24, 70, 470), fontSize: 25, fontWeight: 700, letterSpacing: "-0.02em", color: "#f5f5f7", lineHeight: 1.15 }}>
            Night trains across the Alps
          </div>
          {[112, 128, 144].map((y, i) => (
            <div key={y} style={{ ...abs(24, y + 22, i === 2 ? 300 : 470, 7), borderRadius: 4, background: "rgba(255,255,255,.14)" }} />
          ))}
          <div style={{ ...abs(24, 196, 470, 170), borderRadius: 10, background: "linear-gradient(160deg,#27466b 0%,#3d6f8f 38%,#c98b5e 75%,#e9b07a 100%)", overflow: "hidden" }}>
            <div style={{ ...abs(-20, 110, 520, 80), background: "#16263a", borderRadius: "50% 50% 0 0 / 70% 70% 0 0" }} />
            <div style={{ ...abs(60, 126, 300, 10), background: "#0d1724", borderRadius: 3 }} />
          </div>
          {[386, 402, 418, 434, 466, 482, 498, 514, 546, 562].map((y, i) => (
            <div key={y} style={{ ...abs(24, y, i % 4 === 3 ? 260 : 470, 7), borderRadius: 4, background: "rgba(255,255,255,.12)" }} />
          ))}
        </div>
      </Window>

      {/* NerveDeck's overlay (the real one, as stills), opened by the phone's Overlay button where the pointer is. */}
      {overlayOpen > 0 && (
        <div style={{ position: "absolute", inset: 0, zIndex: 25, opacity: overlayOpen, transform: `scale(${0.85 + 0.15 * ease(overlayOpen)})`, transformOrigin: `${OVERLAY[0]}px ${OVERLAY[1]}px` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={picked ? "/media/remote-overlay-hover.webp" : "/media/remote-overlay.webp"} alt="" style={{ ...abs(OVERLAY[0] - OVERLAY_SIZE / 2, OVERLAY[1] - OVERLAY_SIZE / 2, OVERLAY_SIZE, OVERLAY_SIZE), filter: "drop-shadow(0 20px 40px rgba(0,0,0,.5))" }} />
        </div>
      )}
      <Ripple x={FOLLOW[0]} y={FOLLOW[1]} p={seg(t, 2.38, 2.9)} />
      <Ripple x={MUTE[0]} y={MUTE[1]} p={seg(t, 12.95, 13.45)} color={UI.accent} size={60} />
      <Cursor x={cx} y={cy} />
      <Toast t={t} from={13.2} to={MOUSE_DUR - 0.1} icon={<MicOff size={16} color="#fff" />} title="Microphone muted" body="Voice chat" />
    </>
  );

  // ── Phone: the app's MouseScreen (`mouseLayout`, portrait): the pad, the Trackpad | Gyro switch
  // under it, then Left | (Overlay) | Right along the bottom. In the app's dp, scaled to the drawing.
  const at = ease(seg(t, 6.85, 7.15));
  const C = { x: 9, y: PHONE_TOP, w: 282, h: 611 - PHONE_TOP };
  const zt = mouseLayout(C.w / DP, C.h / DP, false), zg = mouseLayout(C.w / DP, C.h / DP, true);
  type Z = { x: number; y: number; w: number; h: number };
  const mix = (a: Z, b: Z | null): Z => {
    const to = b ?? { ...a, w: 0 };
    return { x: C.x + lerp(a.x, to.x, at) * DP, y: C.y + lerp(a.y, to.y, at) * DP, w: lerp(a.w, to.w, at) * DP, h: lerp(a.h, to.h, at) * DP };
  };
  const pad = mix(zt.pad, zg.pad);
  const left = mix(zt.left, zg.left), right = mix(zt.right, zg.right);
  const overlayZ = zg.overlay!;
  const overlay = { x: C.x + overlayZ.x * DP, y: C.y + overlayZ.y * DP, w: overlayZ.w * DP, h: overlayZ.h * DP };
  const sw = { x: C.x + zt.switch.x * DP, y: C.y + zt.switch.y * DP, w: Math.min(zt.switch.w, 280) * DP, h: 40 * DP };
  sw.x = C.x + (C.w - sw.w) / 2;
  const half = (sw.w - 6) / 2;
  const padC: P = [pad.x + pad.w / 2, pad.y + pad.h / 2];
  const one: P = [padC[0] + (cx - 420) * 0.5, padC[1] + (cy - 330) * 0.55];
  const oneO = t < 3 ? seg(t, 0.15, 0.35) * (1 - seg(t, 2.6, 2.85)) : 0;
  const twoO = seg(t, 3.9, 4.15) * (1 - seg(t, 6.5, 6.75));
  const sp = ease(seg(t, 4.2, 6.4));
  const overlayDown = within(t, 11.3, 12.95);
  const btn = (r: Z, label: ReactNode, down = false, o = 1) => (
    <div style={{ ...abs(r.x, r.y, r.w, r.h), borderRadius: 14, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, fontSize: 12, fontWeight: 700, color: down ? "#fff" : UI.text, background: down ? UI.accent : UI.surface, boxShadow: `inset 0 0 0 1px ${down ? UI.accent : UI.line}`, opacity: o, overflow: "hidden" }}>
      {label}
    </div>
  );
  const seg2 = (i: number, label: string, glyph: ReactNode) => {
    const on = Math.round(at) === i;
    return (
      <div style={{ ...abs(3 + i * half, 3, half, sw.h - 6), display: "flex", alignItems: "center", justifyContent: "center", gap: 5, fontSize: 10.5, fontWeight: 700, color: on ? "#fff" : UI.soft }}>
        {glyph}
        {label}
      </div>
    );
  };

  const phone = (
    <>
      <Handle />
      <div style={{ ...abs(pad.x, pad.y, pad.w, pad.h), borderRadius: 17, background: UI.surface, border: `1px ${gyro ? "dashed" : "solid"} ${gyro ? UI.accent : UI.line}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 5, textAlign: "center", padding: 12 }}>
        {gyro ? <Smartphone size={20} color={UI.accent} /> : <SquareDashedMousePointer size={20} color={UI.faint} />}
        <div style={{ fontSize: 12, fontWeight: 700, color: UI.soft }}>{gyro ? "Gyro on" : "Trackpad"}</div>
        <div style={{ fontSize: 9, lineHeight: 1.5, color: UI.faint }}>
          {gyro ? <>Turn the phone to aim · rotation is locked<br />The touchpad still works: tap, drag, two-finger scroll</> : <>Tap = click · tap then drag = drag<br />Two fingers: tap = right click, drag = scroll</>}
        </div>
      </div>
      <div style={{ ...abs(sw.x, sw.y, sw.w, sw.h), borderRadius: sw.h / 2, background: UI.surface, boxShadow: `inset 0 0 0 1px ${UI.line}` }}>
        <div style={{ ...abs(3 + at * half, 3, half, sw.h - 6), borderRadius: (sw.h - 6) / 2, background: UI.accent }} />
        {seg2(0, "Trackpad", <SquareDashedMousePointer size={12} />)}
        {seg2(1, "Gyro", <Smartphone size={12} />)}
      </div>
      {btn(left, "Left")}
      {at > 0.01 && btn(overlay, <><Disc3 size={20} /><span style={{ fontSize: 9.5 }}>Overlay</span></>, overlayDown, at)}
      {btn(right, "Right")}
      <Finger x={one[0]} y={one[1]} o={oneO} press={pulse(t, 2.35, 0.25)} />
      <Finger x={padC[0] - 32} y={lerp(pad.y + pad.h * 0.78, pad.y + pad.h * 0.3, sp)} o={twoO} />
      <Finger x={padC[0] + 28} y={lerp(pad.y + pad.h * 0.8, pad.y + pad.h * 0.32, sp)} o={twoO} />
      <Finger x={overlay.x + overlay.w / 2} y={overlay.y + overlay.h / 2} o={seg(t, 11.15, 11.3) * (1 - seg(t, 12.9, 13.05))} press={overlayDown ? 1 : 0} />
    </>
  );

  return { screen, phone, tilt, shake: 0 };
}

export const mouseStill = 12.6;
