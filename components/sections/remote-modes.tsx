"use client";

// The remote: the deck first (DeckStory, the editor and the devices on video), then Mouse,
// Keyboard, Presenter and Gamepad, under one row of tabs that floats over both. A drawn computer and phone act each one out together (components/remote/*: every frame
// is a pure function of time, so a tap on the phone lands on the screen on the same frame). The
// scroll is the clock: the stage pins, and scrolling plays the modes one after another; the tabs
// and the steps jump the scroll to their moment. Drawn at a fixed size and scaled to fit.
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Gamepad2, Grid3x3, Keyboard, Mouse, Presentation, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useVisitor, type Visitor } from "@/components/site/platform";
import { GAMEPAD_DUR, gamepadFrame, gamepadStill } from "@/components/remote/gamepad";
import { KEYBOARD_DUR, keyboardFrame, keyboardStill } from "@/components/remote/keyboard";
import { MOUSE_DUR, mouseFrame, mouseStill } from "@/components/remote/mouse";
import { PRESENTER_DUR, presenterFrame, presenterStill } from "@/components/remote/presenter";
import type { Frame } from "@/components/remote/types";
import { Reveal } from "@/components/site/reveal";
import { DeckStory } from "@/components/sections/deck-story";

type Scene = {
  id: string;
  tab: string;
  icon: LucideIcon;
  landscape?: boolean;
  dur: number;
  still: number;
  title: string;
  body: string;
  note?: string | Record<Visitor, string>;
  beats: { at: number; label: string }[];
  frame: (t: number) => Frame;
};

const SCENES: Scene[] = [
  {
    id: "mouse",
    tab: "Mouse",
    icon: Mouse,
    dur: MOUSE_DUR,
    still: mouseStill,
    title: "A trackpad in your hand.",
    body: "Glide, tap and scroll with two fingers, like a laptop's trackpad. Switch to Gyro and just point the phone: the cursor follows, and Overlay opens your NerveDeck overlay right where it is.",
    beats: [
      { at: 0, label: "Glide to point" },
      { at: 2.2, label: "Tap to click" },
      { at: 3.8, label: "Two fingers to scroll" },
      { at: 6.8, label: "Gyro: point the phone" },
      { at: 11.1, label: "Hold Overlay, aim, let go" },
    ],
    frame: mouseFrame,
  },
  {
    id: "keyboard",
    tab: "Keyboard",
    icon: Keyboard,
    dur: KEYBOARD_DUR,
    still: keyboardStill,
    title: "Your keyboard, plus the keys a PC needs.",
    body: "Type with the phone keyboard you already know. NerveDeck adds only what it's missing: Ctrl, Win, Alt and Shift that chord with what you type, then arrows, F-keys and a numpad.",
    beats: [
      { at: 0, label: "Type on your phone's keyboard" },
      { at: 4.8, label: "Ctrl + S, as a chord" },
      { at: 6.8, label: "F-keys, Nav and Numpad on top" },
    ],
    frame: keyboardFrame,
  },
  {
    id: "presenter",
    tab: "Presenter",
    icon: Presentation,
    dur: PRESENTER_DUR,
    still: presenterStill,
    title: "Run the room from your pocket.",
    body: "A Next button you can't miss, and the volume keys when you'd rather not look. Hold Laser and aim the phone to put a dot on the slide. Blank the screen, start from here, and keep to time.",
    note: "Next and Previous work in any slide app. The laser is drawn by NerveDeck over everything on screen.",
    beats: [
      { at: 0, label: "Next, big enough to hit blind" },
      { at: 3.9, label: "Hold Laser and aim the phone" },
      { at: 9.4, label: "Blank the screen" },
      { at: 12.1, label: "Or press volume down" },
      { at: 13.7, label: "A timer that buzzes at your marks" },
    ],
    frame: presenterFrame,
  },
  {
    id: "gamepad",
    tab: "Gamepad",
    icon: Gamepad2,
    landscape: true,
    dur: GAMEPAD_DUR,
    still: gamepadStill,
    title: "A controller when there isn't one.",
    body: "Turn the phone sideways and your PC sees a real game controller: an Xbox 360 pad, a DualShock 4 or a DualSense. Analog triggers, rumble back in your hand, and a layout you can rearrange for each game.",
    note: {
      macos: "Coming to the Mac later; the other modes work today.",
      windows: "Needs the free ViGEmBus driver, which gives Xbox 360 and DualShock 4 pads.",
      linux: "All three pads, through the kernel's own drivers.",
      all: "Which pads you get depends on your computer's system.",
    },
    beats: [
      { at: 0, label: "Shows up as a real controller" },
      { at: 2.5, label: "Rumble comes back to your hand" },
      { at: 7.7, label: "Analog triggers" },
      { at: 10.3, label: "Xbox 360, DualShock 4 or DualSense" },
    ],
    frame: gamepadFrame,
  },
];

/** The tabs: the deck (its own section above the modes' stage), then each scene. */
const TABS: { id: string; tab: string; icon: LucideIcon }[] = [{ id: "deck", tab: "Deck", icon: Grid3x3 }, ...SCENES];

const FACTS = [
  { title: "The deck first, the rest when you want it.", body: "A new phone gets the deck. Turn on Mouse, Keyboard, Presenter or Gamepad for each phone in NerveDeck's Devices page." },
  { title: "One handle switches modes.", body: "The chevron at the top of the screen, or at the side when the phone is sideways. Tap or drag it, and pick a mode or another PC." },
  { title: "Straight to your PC.", body: "Phone and computer talk directly on your Wi-Fi, encrypted, and only once you've approved the phone." },
];

// ── The stage, in points ─────────────────────────────────────────────────────────────────────
type Box = { x: number; y: number; w: number; h: number };
const LAYOUT = {
  wide: {
    W: 1200, H: 700,
    monitor: { x: 380, y: 24, w: 790, h: 500 } as Box,
    portrait: { x: 60, y: 96, w: 282, h: 584 } as Box,
    landscape: { x: 30, y: 400, w: 584, h: 282 } as Box,
  },
  tall: {
    W: 800, H: 1100,
    monitor: { x: 20, y: 20, w: 760, h: 481 } as Box,
    portrait: { x: 255, y: 500, w: 290, h: 600 } as Box,
    landscape: { x: 60, y: 610, w: 680, h: 328 } as Box,
  },
};
/** What the screen and phone scenes are drawn at. */
const SCREEN = { w: 800, h: 500 };
const PHONE_P = { w: 300, h: 620 };
const BEZEL = 9;

function Monitor({ box, children }: { box: Box; children: ReactNode }) {
  const inner = box.w - 2 * 10;
  const k = inner / SCREEN.w;
  return (
    <div style={{ position: "absolute", left: box.x, top: box.y, width: box.w }}>
      <div style={{ padding: 10, borderRadius: 18, background: "#0b0b0c", boxShadow: "0 30px 80px rgba(0,0,0,.55), 0 0 0 1px rgba(255,255,255,.1)" }}>
        <div style={{ width: inner, height: SCREEN.h * k, borderRadius: 9, overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: SCREEN.w, height: SCREEN.h, transform: `scale(${k})`, transformOrigin: "0 0" }}>{children}</div>
        </div>
      </div>
      {/* Stand */}
      <div style={{ margin: "0 auto", width: 90, height: 56, background: "linear-gradient(#3a3a3c, #232325)", clipPath: "polygon(18% 0, 82% 0, 92% 100%, 8% 100%)" }} />
      <div style={{ margin: "0 auto", width: 230, height: 10, borderRadius: "6px 6px 3px 3px", background: "linear-gradient(#48484a, #2c2c2e)", boxShadow: "0 14px 30px rgba(0,0,0,.5)" }} />
    </div>
  );
}

function Phone({ box, landscape, frame, t, mode }: { box: Box; landscape?: boolean; frame: Frame; t: number; mode: string }) {
  const vw = landscape ? PHONE_P.h : PHONE_P.w;
  const k = (box.w - 2 * BEZEL) / vw;
  const tilt = frame.tilt ?? { x: 0, y: 0 };
  const shake = frame.shake ?? 0;
  const jx = shake ? Math.sin(t * 95) * 5 * shake : 0;
  const jr = shake ? Math.sin(t * 77) * 1.2 * shake : 0;
  return (
    <motion.div
      initial={false}
      animate={{ left: box.x, top: box.y, width: box.w, height: box.h }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      style={{ position: "absolute", perspective: 1100, zIndex: 5 }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 46,
          background: "#0b0b0c",
          padding: BEZEL,
          boxShadow: "0 40px 90px rgba(0,0,0,.6), 0 0 0 1.5px #2c2c2e, inset 0 0 0 1px rgba(255,255,255,.08)",
          transform: `translateX(${jx}px) rotate(${jr}deg) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Volume key on the long edge: pressed in for Presenter's "volume down". */}
        <div
          style={{
            position: "absolute",
            ...(landscape ? { top: -4, left: 120, width: 60, height: 4, borderRadius: "3px 3px 0 0" } : { right: -4, top: 150, width: 4, height: 60, borderRadius: "0 3px 3px 0" }),
            background: "#2c2c2e",
            transform: frame.volume ? (landscape ? "translateY(2px)" : "translateX(-2px)") : undefined,
            transition: "transform .1s",
          }}
        />
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 38, overflow: "hidden", background: "#0f1013" }}>
          <AnimatePresence initial={false}>
            <motion.div
              key={mode}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              style={{ position: "absolute", left: 0, top: 0, width: vw, height: landscape ? PHONE_P.w : PHONE_P.h, transform: `scale(${k})`, transformOrigin: "0 0" }}
            >
              {frame.phone}
            </motion.div>
          </AnimatePresence>
          {/* Glass: a soft sheen that moves as the phone turns. */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background: `linear-gradient(${115 + tilt.y * 2}deg, rgba(255,255,255,0) 30%, rgba(255,255,255,${0.05 + Math.abs(tilt.y) / 300}) 48%, rgba(255,255,255,0) 62%)`,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

/** Scroll per second of film, in viewport heights. */
const VH_PER_SECOND = 20;
const STARTS = SCENES.reduce<number[]>((a, sc, i) => [...a, i ? a[i - 1] + SCENES[i - 1].dur : 0], []);
const TOTAL = SCENES.reduce((a, sc) => a + sc.dur, 0);

export function RemoteModes() {
  const deckTrack = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const visitor = useVisitor();
  const [size, setSize] = useState({ w: 1200, h: 700 });
  const [g, setG] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setG(Math.min(TOTAL - 0.001, Math.max(0, p * TOTAL))));
  // The deck's part: its film's progress, and whether the modes' stage has taken over yet.
  const [deckP, setDeckP] = useState(0);
  const [onDeck, setOnDeck] = useState(true);
  const { scrollYProgress: deckProgress } = useScroll({ target: deckTrack, offset: ["start start", "end end"] });
  const { scrollYProgress: modesIn } = useScroll({ target: track, offset: ["start end", "start start"] });
  useMotionValueEvent(deckProgress, "change", setDeckP);
  useMotionValueEvent(modesIn, "change", (v) => setOnDeck(v < 0.5));

  useEffect(() => {
    const el = stage.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  let mode = 0;
  STARTS.forEach((st, i) => {
    if (g >= st) mode = i;
  });
  const scene = SCENES[mode];
  /** The tab on show: the deck until the modes' stage takes over. */
  const active = onDeck ? 0 : mode + 1;
  const t = g - STARTS[mode];
  const frame = scene.frame(t);
  const L = size.w / Math.max(1, size.h) < 1 ? LAYOUT.tall : LAYOUT.wide;
  const k = Math.min(size.w / L.W, size.h / L.H);
  const beat = scene.beats.reduce((a, b, i) => (t >= b.at ? i : a), 0);
  const note = typeof scene.note === "string" ? scene.note : scene.note?.[visitor];

  const toDeck = () => {
    const el = deckTrack.current;
    if (el) scrollTo({ top: el.getBoundingClientRect().top + scrollY + 2, behavior: "smooth" });
  };
  /** Scroll so the film is at second `at` of mode `m`. */
  const jump = (m: number, at = 0) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY;
    const span = el.offsetHeight - innerHeight;
    scrollTo({ top: top + ((STARTS[m] + at + 0.05) / TOTAL) * span, behavior: "smooth" });
  };

  return (
    <section id="remote" className="cinema bg-bg">
      <div className="mx-auto max-w-[1080px] px-5 pt-28 text-center sm:pt-36">
        <Reveal>
          <p className="t-eyebrow">The remote</p>
          <h2 className="t-headline mt-2">Your phone, five ways.</h2>
          <p className="t-lead mx-auto mt-5 max-w-[700px]">
            A deck of buttons, a trackpad, a keyboard, a presentation clicker and a game controller, each on its own
            screen, a flick of a handle apart. The deck comes first. Keep scrolling.
          </p>
        </Reveal>
      </div>

      <div className="relative">
        {/* The mode tabs float over the deck's stage and the modes' stage alike. */}
        <div className="pointer-events-none sticky top-[calc(52px+2vh)] z-30 flex h-0 items-start justify-center px-3 sm:px-5">
          <div className="pointer-events-auto snap-row relative max-w-full shrink-0 gap-1 rounded-full bg-fill p-1 backdrop-blur-xl" role="tablist" aria-label="Phone mode">
            {TABS.map((s, i) => {
              const Icon = s.icon;
              const on = i === active;
              const fill = i === 0 ? (onDeck ? deckP : 1) : on ? t / SCENES[i - 1].dur : i < active ? 1 : 0;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  data-jump
                  aria-selected={on}
                  onClick={() => (i === 0 ? toDeck() : jump(i - 1))}
                  className={`relative flex h-10 items-center gap-2 rounded-full px-3.5 text-[14px] font-medium transition-colors sm:px-5 sm:text-[15px] ${on ? "text-ink" : "text-ink-2 hover:text-ink"}`}
                >
                  {on && (
                    <motion.span layoutId="remote-mode" className="absolute inset-0 overflow-hidden rounded-full bg-[var(--thumb)] shadow-[0_1px_3px_rgba(0,0,0,.2)]" transition={{ type: "spring", stiffness: 500, damping: 40 }}>
                      <span className="absolute bottom-0 left-0 h-[2px] bg-[var(--link)]" style={{ width: `${fill * 100}%` }} />
                    </motion.span>
                  )}
                  <Icon className="relative hidden size-[17px] sm:block" strokeWidth={2} aria-hidden />
                  <span className="relative">{s.tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <DeckStory track={deckTrack} />

      <div ref={track} style={{ height: `${TOTAL * VH_PER_SECOND + 100}vh` }} className="relative">
        <div className="sticky top-0 flex h-dvh flex-col items-center px-3 pt-[calc(52px+2vh)] pb-[3vh] sm:px-5">
          {/* The mode tabs float here (see above). */}
          <div className="h-12 shrink-0" />
          <div ref={stage} className="relative mt-[2vh] min-h-0 w-full max-w-[1400px] flex-1" role="img" aria-label={`${scene.tab} mode: ${scene.body}`}>
            <div style={{ position: "absolute", left: (size.w - L.W * k) / 2, top: (size.h - L.H * k) / 2, width: L.W, height: L.H, transform: `scale(${k})`, transformOrigin: "0 0" }}>
              <Monitor box={L.monitor}>
                <AnimatePresence initial={false}>
                  <motion.div key={scene.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} className="absolute inset-0">
                    {frame.screen}
                  </motion.div>
                </AnimatePresence>
              </Monitor>
              <Phone box={scene.landscape ? L.landscape : L.portrait} landscape={scene.landscape} frame={frame} t={t} mode={scene.id} />
            </div>
          </div>

          <div className="mt-[2vh] w-full max-w-[1080px] shrink-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={scene.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-x-10 gap-y-2 md:flex-row md:items-start"
              >
                <div className="md:w-[46%]">
                  <h3 className="text-[clamp(22px,2.4vw,32px)] leading-tight font-bold tracking-[-0.025em]">{scene.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-snug text-ink-2 max-sm:hidden">{scene.body}</p>
                  {note && <p className="mt-1.5 text-[13px] text-ink-3">{note}</p>}
                </div>
                <ol className="flex flex-1 flex-wrap gap-x-5 gap-y-1.5" aria-label={`${scene.tab} mode, step by step`}>
                  {scene.beats.map((b, i) => {
                    const end = scene.beats[i + 1]?.at ?? scene.dur;
                    const fill = Math.min(1, Math.max(0, (t - b.at) / (end - b.at)));
                    return (
                      <li key={b.label} className="relative">
                        <button type="button" onClick={() => jump(mode, b.at)} className={`pb-1.5 text-left text-[14px] transition-colors sm:text-[15px] ${i === beat ? "font-semibold text-ink" : "text-ink-3 hover:text-ink-2"}`}>
                          {b.label}
                        </button>
                        <span className="absolute bottom-0 left-0 h-px w-full bg-line" />
                        <span className="absolute bottom-0 left-0 h-px bg-ink" style={{ width: `${fill * 100}%` }} />
                      </li>
                    );
                  })}
                </ol>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      </div>

      <div className="mx-auto grid max-w-[1080px] gap-10 px-5 pt-16 pb-28 sm:grid-cols-3 sm:pb-36">
        {FACTS.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.08}>
            <h3 className="text-[21px] font-semibold tracking-tight">{f.title}</h3>
            <p className="mt-2 text-[16px] text-ink-2">{f.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
