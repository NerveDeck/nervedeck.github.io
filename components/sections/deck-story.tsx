"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useSyncExternalStore, type RefObject } from "react";
import { Clip } from "@/components/site/clip";

const BEATS = [
  { title: "Your deck, on every screen.", body: "Lay it out once in NerveDeck. Your phone and iPad get it, resized keys included." },
  { title: "Tap it there. It happens here.", body: "Go live, mute, light up, turn the game down. Your computer does it, live." },
  { title: "Dials, not just keys.", body: "Turn the game down and the music up with the mouse wheel in the overlay, or a hardware dial on a Stream Deck+." },
  { title: "Tiles that keep up.", body: "On Air, Muted, Liked: a tile shows what is true right now." },
  { title: "Your phone joins in.", body: "The NerveDeck phone app puts the deck on any phone or tablet on your Wi-Fi, in the theme you picked on your computer. You approve each device once." },
];
/** Scroll progress at which each caption comes in (the first is there from the start). */
const IN = [-1, 0.27, 0.44, 0.61, 0.78];
/**
 * Where the camera looks for the last three captions: a point on the stage (fractions of its box)
 * and how close. Wide stage first, the stacked phone layout second.
 */
const SHOTS = {
  wide: [{ x: 0.5, y: 0.5, s: 1 }, { x: 0.86, y: 0.38, s: 1.85 }, { x: 0.66, y: 0.44, s: 1.6 }, { x: 0.445, y: 0.8, s: 1.7 }],
  tall: [{ x: 0.5, y: 0.5, s: 1 }, { x: 0.8, y: 0.45, s: 1.5 }, { x: 0.62, y: 0.5, s: 1.35 }, { x: 0.38, y: 0.8, s: 1.3 }],
};
/** The camera leaves for shot i+1 at MOVE[i] and has arrived by the time its caption is in. */
const MOVE = [0.4, 0.57, 0.74];
const TRAVEL = 0.1;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => t * t * (3 - 2 * t);
function shot(v: number, wide: boolean) {
  const shots = wide ? SHOTS.wide : SHOTS.tall;
  let c = shots[0];
  MOVE.forEach((at, i) => {
    const t = ease(clamp((v - at) / TRAVEL));
    const to = shots[i + 1];
    c = { x: c.x + (to.x - c.x) * t, y: c.y + (to.y - c.y) * t, s: c.s + (to.s - c.s) * t };
  });
  return c;
}

const subscribeWide = (cb: () => void) => {
  const mq = matchMedia("(min-width: 768px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

function Caption({ i, p }: { i: number; p: MotionValue<number> }) {
  const rise = (v: number) => clamp((v - IN[i]) / 0.04);
  const fall = (v: number) => (i + 1 < IN.length ? clamp((v - (IN[i + 1] - 0.05)) / 0.04) : 0);
  // Opacity goes through a function, not a keyframe range: motion hands ranged opacity to a native
  // scroll timeline, which loses step with the transforms beside it.
  const opacity = useTransform(p, (v) => rise(v) * (1 - fall(v)));
  const y = useTransform(p, (v) => 16 * (1 - rise(v)) - 16 * fall(v));
  const Title = "h3";
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-x-0 top-0">
      <p className="t-eyebrow">The remote · Deck</p>
      <Title className="t-headline mt-1 text-[clamp(32px,4.6vw,58px)]">{BEATS[i].title}</Title>
      <p className="mx-auto mt-3 max-w-[600px] text-[clamp(15px,1.5vw,19px)] leading-snug text-ink-2">{BEATS[i].body}</p>
    </motion.div>
  );
}

/**
 * The remote's first mode, the deck, told by scroll (RemoteModes puts it first, under the
 * remote's own tabs; `track` is its scroll track, which those tabs read): the editor on the computer first, then the iPad and the phone come in
 * beside it showing the same deck; then the camera moves in on what the deck does that a grid of
 * buttons doesn't: dials, tiles with live state, the remote. The three takes were recorded
 * together (scripts/record-deck.mjs), so a tap on the phone lands in the editor on the same frame;
 * they restart together to stay so.
 */
export function DeckStory({ track }: { track: RefObject<HTMLDivElement | null> }) {
  const editor = useRef<HTMLVideoElement>(null);
  const tablet = useRef<HTMLVideoElement>(null);
  const phone = useRef<HTMLVideoElement>(null);
  const wide = useSyncExternalStore(subscribeWide, () => matchMedia("(min-width: 768px)").matches, () => true);
  const { scrollYProgress: p } = useScroll({ target: track, offset: ["start start", "end end"] });

  const fade = (from: number, to: number) => (v: number) => clamp((v - from) / (to - from));
  const editorScale = useTransform(p, [0.04, 0.22], [1.28, 0.8]);
  const editorX = useTransform(p, [0.04, 0.22], ["0%", "-21%"]);
  const editorY = useTransform(p, [0.04, 0.22], ["0%", "-3%"]);
  const tabletX = useTransform(p, [0.06, 0.24], ["70vw", "0vw"]);
  const tabletIn = useTransform(p, fade(0.06, 0.14));
  const phoneY = useTransform(p, [0.12, 0.28], ["60vh", "0vh"]);
  const phoneIn = useTransform(p, fade(0.12, 0.2));
  // The camera: the stage scales from its top-left corner and slides so the shot's point sits in the middle.
  const camScale = useTransform(p, (v) => shot(v, wide).s);
  const camX = useTransform(p, (v) => { const c = shot(v, wide); return `${(0.5 - c.x * c.s) * 100}%`; });
  const camY = useTransform(p, (v) => { const c = shot(v, wide); return `${(0.5 - c.y * c.s) * 100}%`; });

  const restart = () => {
    for (const v of [editor.current, tablet.current, phone.current]) {
      if (!v) continue;
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };

  return (
    <div id="deck">
      <div ref={track} className="relative h-[580vh]">
        <div className="sticky top-0 flex h-dvh flex-col items-center overflow-hidden">
          {/* The caption sits on its own ground, so a close shot passes under it, not through it. */}
          {/* Room at the top for the nav and the remote's mode tabs, which float over this stage. */}
          <div className="relative z-10 w-full shrink-0 bg-bg px-4 pt-[calc(52px+3vh+52px)] sm:px-5">
            <div className="relative mx-auto h-[190px] max-w-[1040px] text-center sm:h-[200px]">
              {BEATS.map((b, i) => (
                <Caption key={b.title} i={i} p={p} />
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-full h-12 bg-linear-to-b from-bg to-transparent" />
          </div>

          {/* The stage: sized so all three devices fit under the caption in one viewport. */}
          <div className="flex w-full justify-center px-4 sm:px-5">
          <motion.div
            style={{ scale: camScale, x: camX, y: camY }}
            className="relative mt-2 aspect-[4/5] w-full max-w-[min(100%,calc((100dvh-352px)*0.8))] origin-top-left will-change-transform md:aspect-[7/4] md:max-w-[min(1500px,calc((100dvh-352px)*1.75))]"
          >
            <motion.div
              style={{ scale: editorScale, x: editorX, y: editorY }}
              className="absolute top-0 left-[11%] w-[78%] overflow-hidden rounded-[clamp(8px,1vw,14px)] shadow-lift ring-1 ring-hairline will-change-transform md:top-[2%] md:left-[18%] md:w-[64%] origin-top"
            >
              <div className="aspect-[2160/1398] bg-[#1c1c1e]">
                <Clip videoRef={editor} src="/video/deck-editor.mp4" poster="/video/deck-editor.jpg" loop={false} onEnded={restart} label="NerveDeck's deck editor on the computer" />
              </div>
            </motion.div>

            <motion.div
              style={{ x: tabletX, opacity: tabletIn }}
              className="absolute top-[33%] left-[40%] w-[60%] rounded-[clamp(10px,1.6vw,22px)] bg-[#0b0b0c] p-[clamp(4px,0.7vw,10px)] shadow-lift ring-1 ring-hairline will-change-transform md:top-[19%] md:left-[55%] md:w-[41%]"
            >
              <div className="aspect-[2064/1542] overflow-hidden rounded-[clamp(6px,1vw,13px)]">
                <Clip videoRef={tablet} src="/video/deck-tablet.mp4" poster="/video/deck-tablet.jpg" loop={false} label="The same deck on an iPad" />
              </div>
            </motion.div>

            <motion.div
              style={{ y: phoneY, opacity: phoneIn }}
              className="absolute top-[70%] left-[2%] w-[68%] rounded-[clamp(12px,2vw,28px)] bg-[#0b0b0c] p-[clamp(3px,0.5vw,7px)] shadow-lift ring-1 ring-hairline will-change-transform md:top-[66%] md:left-[27%] md:w-[35%]"
            >
              <div className="aspect-[1912/880] overflow-hidden rounded-[clamp(9px,1.6vw,22px)]">
                <Clip videoRef={phone} src="/video/deck-phone.mp4" poster="/video/deck-phone.jpg" loop={false} label="The same deck on a phone" />
              </div>
            </motion.div>
          </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
