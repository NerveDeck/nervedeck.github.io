"use client";

import { AppWindow, CodeXml, Music, RadioTower, Sparkles, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useOS, useVisitor } from "@/components/site/platform";
import { Sandbox, type SandboxEvent, type SandboxHandle } from "@/components/site/sandbox";
import { platformFor } from "@/lib/content";

// The overlay's tour: a film with the real overlay as its cast. The overlay (public/sandbox, the app's own
// code on the `tour` sample profile) lives in a large frame, the "world"; a camera on this page
// follows it as rings open, and each kind of item gets a title card as the pointer reaches it.
//
// The scroll starts a scene; the clock plays it. Each scroll gesture moves one scene on (or back),
// each scene runs at its own pace from start to end, and scrolling while it plays is held, so the
// film never fast-forwards or skips however fast the page is scrolled.

type Step = [op: string, ...args: unknown[]];
/** Where the title card sits on a wide screen; the overlay takes the opposite side. (Phones: card below, overlay above.) */
type Place = "left" | "right" | "low-left" | "high-right";
type Shot = {
  /** What the camera keeps in frame: the middle of the open ring, or the pointer. */
  look: "hub" | "pointer";
  /** How close, in units where 1 shows the whole overlay with room around it. */
  zoom: number;
  /** Director steps (sandbox/src/director.js `timeline`); `move` and `wait` lengths are film units (RATE a second). */
  steps: Step[];
};
type Scene = { no?: string; kind?: string; title?: string; body?: string; place?: Place; shots: Shot[] };

// Items are named as they show at that moment ("Muted" once muted, "LIVE" once the workflow ran).
// An overlay reopens where the pointer is, so the camera never has to travel back; and a scene that
// ends by running something reopens the overlay, so no scene comes to rest on an empty stage.
const SCENES: Scene[] = [
  { shots: [{ look: "hub", zoom: 0.95, steps: [["wait", 0, 0.6], ["open", "tour"], ["wait", 0, 1]] }] },
  {
    kind: "Profile", title: "The ring you open.", body: "A profile is one set of actions, for one thing you do. This one is Everyday.", place: "left",
    shots: [{ look: "hub", zoom: 1.3, steps: [["wait", 0, 2]] }],
  },
  {
    no: "01", kind: "Button", title: "One press.", body: "It does one thing, and the overlay is gone before you look at it.", place: "right",
    shots: [{ look: "pointer", zoom: 2, steps: [["move", "Screenshot", 1], ["wait", 0, 2.6], ["release"], ["wait", 0, 1], ["open", "tour"], ["wait", 0, 0.4]] }],
  },
  {
    no: "02", kind: "Toggle", title: "It remembers.", body: "On or off, and it shows which. Mute reads Muted the next time you open the overlay.", place: "low-left",
    shots: [{
      look: "pointer", zoom: 2,
      steps: [["move", "Mute", 0.9], ["wait", 0, 2.2], ["release"], ["wait", 0, 0.8], ["open", "tour"], ["wait", 0, 0.4], ["move", "Muted", 0.9], ["wait", 0, 0.4]],
    }],
  },
  {
    no: "03", kind: "Folder", title: "A ring inside the ring.", body: "Folders hold anything, other folders included. As deep as you like.", place: "high-right",
    shots: [
      { look: "pointer", zoom: 2, steps: [["move", "Music", 0.9], ["wait", 0, 2.2]] },
      { look: "hub", zoom: 1.35, steps: [["click"], ["wait", 0, 0.8]] },
    ],
  },
  {
    no: "04", kind: "Dial", title: "Not a press. A value.", body: "Turn the wheel to where you want it. The app follows as you go.", place: "left",
    shots: [
      { look: "pointer", zoom: 2, steps: [["move", "Volume", 0.9], ["wait", 0, 2]] },
      { look: "hub", zoom: 1.6, steps: [["click"], ["wait", 0, 0.6], ["move", { value: 60 }, 0.7], ["move", { value: 80 }, 0.7], ["move", { value: 95 }, 0.7], ["wait", 0, 0.9], ["click"], ["wait", 0, 1], ["open", "tour"], ["wait", 0, 0.4]] },
    ],
  },
  {
    no: "05", kind: "Dynamic", title: "It fills itself in.", body: "A plugin lists what exists right now: your open windows, your scenes, your channels.", place: "right",
    shots: [
      { look: "pointer", zoom: 2, steps: [["move", "Windows", 0.9], ["wait", 0, 2]] },
      { look: "hub", zoom: 1.35, steps: [["click"], ["wait", 0, 1.6], ["move", "VS Code", 0.9], ["wait", 0, 1.2], ["release"], ["wait", 0, 1], ["open", "tour"], ["wait", 0, 0.4]] },
    ],
  },
  {
    no: "06", kind: "Workflow", title: "Many actions. One flick.", body: "Go live, start recording, unmute. In that order, from one item.", place: "low-left",
    shots: [{ look: "pointer", zoom: 2, steps: [["move", "Start Stream", 0.9], ["wait", 0, 2.4], ["release"], ["wait", 0, 1], ["open", "tour"], ["wait", 0, 0.4]] }],
  },
  {
    no: "07", kind: "Link", title: "A door to another overlay.", body: "It opens a whole other profile right where you are. This one already reads LIVE: the workflow ran.", place: "high-right",
    shots: [
      { look: "pointer", zoom: 2, steps: [["move", "Streaming", 0.9], ["wait", 0, 2]] },
      { look: "hub", zoom: 1.3, steps: [["click"], ["wait", 0, 1.4], ["move", "LIVE", 0.9], ["wait", 0, 0.4]] },
    ],
  },
  // The line-up of profiles: the overlay leaves, and its rows come in over these few units.
  { shots: [{ look: "hub", zoom: 0.95, steps: [["close"], ["wait", 0, 5]] }] },
];
const N = SCENES.length;
const SHOTS = SCENES.flatMap((sc, scene) => sc.shots.map((sh) => ({ ...sh, scene })));
const STEPS = SHOTS.flatMap((s) => s.steps);
/** A step's length in scroll units: the director's own rule (clicks and releases take 0.2). */
const len = ([op, , l]: Step) => (op === "move" || op === "wait" ? ((l as number) ?? 1) : op === "click" || op === "release" ? 0.2 : 0);
/** Where each shot starts, in scroll units; the last entry is the whole length. */
const STARTS = SHOTS.reduce<number[]>((acc, s) => [...acc, acc[acc.length - 1] + s.steps.reduce((n, x) => n + len(x), 0)], [0]);
const TOTAL = STARTS[SHOTS.length];
const LAST = SHOTS.length - 1;
/** Where each scene starts, in film units; the last entry is the whole length. */
const SCENE_AT = [...SCENES.map((_, i) => STARTS[SHOTS.findIndex((sh) => sh.scene === i)]), TOTAL];
/** Film units a second: the pace everything plays at. */
const RATE = 1.7;
/** Viewport heights of scroll each scene holds for. */
const HOLD = 65;
/** Where the overlay sits (fractions of the stage) for each place the card can take. */
const ANCHOR: Record<Place, [number, number]> = { left: [0.68, 0.52], right: [0.32, 0.52], "low-left": [0.63, 0.4], "high-right": [0.37, 0.6] };
const CARD_AT: Record<Place, string> = {
  left: "md:inset-x-auto md:bottom-auto md:top-1/2 md:left-[7vw] md:-translate-y-1/2",
  right: "md:inset-x-auto md:bottom-auto md:top-1/2 md:right-[7vw] md:-translate-y-1/2",
  "low-left": "md:inset-x-auto md:bottom-[9vh] md:left-[7vw]",
  "high-right": "md:inset-x-auto md:bottom-auto md:top-[calc(52px+8vh)] md:right-[7vw]",
};
/** The frame the overlay lives in, in its own points. Much larger than any ring, so the overlay can wander. */
const WORLD = { w: 2000, h: 1500 };
/** An item's size in the frame, for the ring drawn round the one on show. */
const ITEM = 78;

/** The profiles line-up at the end: each with a key of its own, and its place on the shared key. */
const CREW: { name: string; icon: LucideIcon; letter: string; rule: string }[] = [
  { name: "Everyday", icon: Sparkles, letter: "E", rule: "The default" },
  { name: "Streaming", icon: RadioTower, letter: "S", rule: "When OBS is in front" },
  { name: "Code", icon: CodeXml, letter: "C", rule: "When the app is Code or Cursor" },
  { name: "Music", icon: Music, letter: "M", rule: "When the window title has Spotify" },
  { name: "Windows", icon: AppWindow, letter: "W", rule: "When the pointer is in the left half" },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const EASE = [0.16, 1, 0.3, 1] as const;
const subscribeWide = (cb: () => void) => {
  const mq = matchMedia("(min-width: 768px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

function Keys({ keys }: { keys: string[] }) {
  return (
    <span className="inline-flex translate-y-[-1px] items-center gap-1 align-middle text-[0.8em]">
      {keys.map((k) => (
        <span key={k} className="kbd">{k}</span>
      ))}
    </span>
  );
}

/** One of the line-up: comes in as the scroll reaches it. */
function Member({ i, t, mods }: { i: number; t: MotionValue<number>; mods: string[] }) {
  const at = STARTS[LAST] + 1.1 + i * 0.55;
  // A function, not a keyframe range: see the note on scroll-linked opacity in REDESIGN_PROGRESS.md.
  const opacity = useTransform(t, (v) => clamp((v - at) / 0.4));
  const y = useTransform(t, (v) => 18 * (1 - clamp((v - at) / 0.4)));
  const m = CREW[i];
  return (
    <motion.li style={{ opacity, y }} className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-0.5 border-t border-line-soft py-3 text-left sm:grid-cols-[auto_1fr_auto_1.4fr] sm:gap-x-5 sm:py-4">
      <span className="row-span-2 grid size-10 place-items-center rounded-full bg-fill-2 sm:row-span-1 sm:size-12">
        <m.icon className="size-5 sm:size-6" strokeWidth={1.8} aria-hidden />
      </span>
      <span className="text-[17px] font-semibold tracking-tight sm:text-[22px]">{m.name}</span>
      <span className="text-[12px] sm:text-[14px]"><Keys keys={[...mods, m.letter]} /></span>
      <span className="col-span-2 col-start-2 text-[13px] text-ink-2 sm:col-span-1 sm:col-start-auto sm:text-[16px]">{m.rule}</span>
    </motion.li>
  );
}

export function OverlayStory() {
  const os = useOS();
  const keys = platformFor(useVisitor()).keys;
  const wide = useSyncExternalStore(subscribeWide, () => matchMedia("(min-width: 768px)").matches, () => true);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const overlay = useRef<SandboxHandle>(null);
  const loaded = useRef(false);
  /** What the overlay last said about itself (fractions of the world). */
  const seen = useRef({ px: 0.5, py: 0.5, cx: null as number | null, cy: null as number | null, on: false });
  /** Where the camera is: the world point in frame, and its scale. Eased toward the shot each frame. */
  const cam = useRef<{ x: number; y: number; z: number; ax: number; ay: number } | null>(null);
  const [shot, setShot] = useState(0);
  const [on, setOn] = useState(false);
  /** The camera has arrived at what it is looking at. */
  const [settled, setSettled] = useState(false);
  const [ran, setRan] = useState<{ scene: number; title: string; how: string } | null>(null);
  const playing = useInView(stage, { amount: 0.6 });

  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  /** The playhead, in film units. The clock moves it; the scroll only says which scene it is headed for. */
  const t = useMotionValue(0);
  const head = useRef({ t: 0, goal: 0, sent: -1, cutAt: 0 });
  const shotAt = (v: number) => {
    let i = LAST;
    while (i > 0 && v < STARTS[i]) i--;
    return i;
  };
  const wanted = useRef(0);
  const aim = (scene: number) => {
    const h = head.current;
    const cur = SHOTS[shotAt(h.t)].scene;
    // The same scene, or the next one: play on. Anything else is a cut to that scene's start.
    if (scene !== cur && scene !== cur + 1) {
      h.t = SCENE_AT[scene];
      h.cutAt = performance.now();
    }
    // Stop a hair short of the next scene, so this one's card and shot hold.
    h.goal = SCENE_AT[scene + 1] - 0.001;
  };
  // The scroll steps the film, one scene per gesture. While the stage is pinned, a wheel, swipe or
  // key starts the next scene (or goes back one), and every scroll after it is held until that
  // scene has played out: scrolling fast never fast-forwards or skips. Past the last scene (or
  // above the first) the page scrolls on as usual. The page position follows the scene, so the
  // scrollbar and the progress line stay true.
  const finishedAt = useRef(0);
  const lastStep = useRef(0);
  const edge = useRef({ inside: false, top: 1 });
  const busy = () => head.current.t < head.current.goal - 0.0005;
  const isInside = () => {
    const r = track.current?.getBoundingClientRect();
    return !!r && r.top <= 1 && r.bottom >= innerHeight - 1;
  };
  /** The scroll range (page offsets) that belongs to scene i. */
  const band = (i: number) => {
    const el = track.current!;
    const top = el.getBoundingClientRect().top + scrollY;
    const span = el.offsetHeight - innerHeight;
    return { from: top + (span * i) / N, to: top + (span * (i + 1)) / N };
  };
  const go = (scene: number, dir: 1 | -1) => {
    wanted.current = scene;
    aim(scene);
    lastStep.current = performance.now();
    const b = band(scene);
    scrollTo({ top: dir > 0 ? b.from + 2 : b.to - 2, behavior: "instant" });
  };
  useEffect(() => {
    /** A scroll intent; true when it was taken (and the page must not scroll). */
    const intent = (dir: 1 | -1, fresh: boolean) => {
      if (!isInside()) return false;
      const at = wanted.current;
      // The ends let the page go: on past the last scene, back up past the first.
      if ((dir > 0 && at === N - 1) || (dir < 0 && at === 0)) return false;
      const now = performance.now();
      const ready =
        dir > 0
          ? !busy() && (fresh || now - finishedAt.current > 350)
          : fresh || now - lastStep.current > 700;
      if (ready) go(at + dir, dir);
      return true;
    };
    let lastWheel = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 1 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const now = performance.now();
      const fresh = now - lastWheel > 220;
      lastWheel = now;
      if (intent(e.deltaY > 0 ? 1 : -1, fresh)) e.preventDefault();
    };
    let touchY = 0;
    let swipeFresh = true;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0].clientY;
      swipeFresh = true;
    };
    const onTouchMove = (e: TouchEvent) => {
      const dy = touchY - e.touches[0].clientY;
      if (Math.abs(dy) < 6) return;
      const before = lastStep.current;
      if (intent(dy > 0 ? 1 : -1, swipeFresh)) {
        e.preventDefault();
        if (lastStep.current !== before) swipeFresh = false;
      }
    };
    const KEYS: Record<string, 1 | -1> = { ArrowDown: 1, PageDown: 1, " ": 1, ArrowUp: -1, PageUp: -1 };
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      let dir = KEYS[e.key];
      if (!dir) return;
      if (e.key === " " && e.shiftKey) dir = -1;
      if (intent(dir, true)) e.preventDefault();
    };
    // A jump the page makes on its own (a link to a section further on, the nav's Pricing, a
    // section's own tabs) goes straight through the film: nothing is held while it travels, and
    // where it comes to rest picks the scene.
    let passing = 0;
    let passEnd = 0;
    const scenePlaced = () => {
      const el = track.current!;
      const p = -el.getBoundingClientRect().top / (el.offsetHeight - innerHeight);
      const scene = Math.min(N - 1, Math.max(0, Math.floor(p * N)));
      wanted.current = scene;
      aim(scene);
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href*='#'], [data-jump]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (a.hasAttribute("data-jump") || href.startsWith("#") || href.startsWith("/#")) passing = performance.now() + 2500;
    };
    const onHash = () => { passing = performance.now() + 2500; };
    // The scrollbar, or a fling that carried in: arriving picks the scene at that end, and inside
    // the stage the page is kept within the playing scene's range.
    const onScroll = () => {
      const r = track.current?.getBoundingClientRect();
      if (!r) return;
      const inside = isInside();
      if (performance.now() < passing) {
        // Still travelling: wait for it to stop, then take the scene it stopped in.
        passing = performance.now() + 250;
        clearTimeout(passEnd);
        passEnd = window.setTimeout(() => {
          passing = 0;
          if (isInside()) scenePlaced();
          edge.current = { inside: isInside(), top: track.current?.getBoundingClientRect().top ?? 1 };
        }, 260);
        edge.current = { inside, top: r.top };
        return;
      }
      if (inside && !edge.current.inside) {
        const scene = edge.current.top > 0 ? 0 : N - 1;
        if (scene !== wanted.current) {
          wanted.current = scene;
          aim(scene);
        }
      } else if (inside) {
        const b = band(wanted.current);
        if (scrollY < b.from - 1 || scrollY > b.to + 1) scrollTo({ top: Math.min(b.to - 2, Math.max(b.from + 2, scrollY)), behavior: "instant" });
      }
      edge.current = { inside, top: r.top };
    };
    // Loaded part-way down: start from the scene the page is on.
    if (isInside()) {
      const el = track.current!;
      const p = -el.getBoundingClientRect().top / (el.offsetHeight - innerHeight);
      wanted.current = Math.min(N - 1, Math.max(0, Math.floor(p * N)));
      edge.current.inside = true;
    }
    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("touchstart", onTouchStart, { passive: true });
    addEventListener("touchmove", onTouchMove, { passive: false });
    addEventListener("keydown", onKey);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("click", onClick, true);
    addEventListener("hashchange", onHash);
    return () => {
      clearTimeout(passEnd);
      removeEventListener("click", onClick, true);
      removeEventListener("hashchange", onHash);
      removeEventListener("wheel", onWheel);
      removeEventListener("touchstart", onTouchStart);
      removeEventListener("touchmove", onTouchMove);
      removeEventListener("keydown", onKey);
      removeEventListener("scroll", onScroll);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (playing && head.current.goal === 0) aim(wanted.current);
  }, [playing]); // eslint-disable-line react-hooks/exhaustive-deps

  // The camera. The world is laid at (x, y) and scaled by z, so that the point on show lands on
  // the anchor: across from the title card when one is up, in the middle otherwise.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const ringSize = useMotionValue(ITEM);
  useAnimationFrame((_, delta) => {
    const el = stage.current;
    if (!el) return;
    const dt = Math.min(delta, 64);

    // The projector: run the playhead toward the end of the scene the scroll is on.
    const h = head.current;
    const wasBusy = h.t < h.goal - 0.0005;
    if (playing && h.t < h.goal) h.t = Math.min(h.goal, h.t + (RATE * dt) / 1000);
    if (wasBusy && h.t >= h.goal - 0.0005) finishedAt.current = performance.now();
    if (h.t !== h.sent && loaded.current) {
      h.sent = h.t;
      overlay.current?.post({ cmd: "seek", t: h.t });
    }
    t.set(h.t);
    const i = shotAt(h.t);
    setShot(i);

    const vw = el.clientWidth, vh = el.clientHeight;
    const s = SHOTS[i];
    const place = SCENES[s.scene].place;
    const d = seen.current;
    const hub = s.look === "hub" && d.cx != null && d.cy != null;
    let [ax, ay] = place ? (wide ? ANCHOR[place] : [0.5, 0.36]) : [0.5, 0.58];
    // A wider shot slides further from the card, so the overlay keeps moving as its rings open and has the room.
    if (place && wide && s.look === "hub") [ax, ay] = [ax + (ax - 0.5) * 0.25, ay + (ay - 0.5) * 0.25];
    // And every shot pushes in a little for as long as it runs.
    const through = clamp((h.t - STARTS[i]) / (STARTS[i + 1] - STARTS[i]));
    const to = {
      x: (hub ? d.cx! : d.px) * WORLD.w,
      y: (hub ? d.cy! : d.py) * WORLD.h,
      z: s.zoom * (1 + 0.08 * through) * Math.min(vw / 420, vh / 560),
      ax,
      ay,
    };
    const c = (cam.current ??= { ...to });
    const k = 1 - Math.exp(-dt / 170);
    c.x += (to.x - c.x) * k;
    c.y += (to.y - c.y) * k;
    c.z += (to.z - c.z) * k;
    c.ax += (to.ax - c.ax) * k;
    c.ay += (to.ay - c.ay) * k;
    x.set(c.ax * vw - c.x * c.z);
    y.set(c.ay * vh - c.y * c.z);
    scale.set(c.z);
    ringSize.set(ITEM * c.z);
    el.style.setProperty("--ax", `${c.ax * 100}%`);
    el.style.setProperty("--ay", `${c.ay * 100}%`);
    setSettled(Math.hypot((to.x - c.x) * c.z + (to.ax - c.ax) * vw, (to.y - c.y) * c.z + (to.ay - c.ay) * vh) < 10);
  });

  const onEvent = (e: SandboxEvent) => {
    // Every (re)load of the frame starts from nothing: hand it the script, then go to where the scroll is.
    if (e.kd === "ready") {
      loaded.current = false;
      overlay.current?.send({ cmd: "timeline", steps: STEPS, start: { x: 0.5, y: 0.5 } }).then(() => {
        loaded.current = true;
        head.current.sent = -1;
      });
    }
    if (e.kd === "cam") {
      seen.current = e;
      setOn(e.on);
    }
    // Not while the overlay is catching up after a cut: those are the scenes that were skipped.
    if (e.kd === "executed" && performance.now() - head.current.cutAt > 900) setRan({ scene: SHOTS[shotAt(head.current.t)].scene, title: e.value != null ? `${e.name} · ${e.value}%` : e.label !== e.name ? e.label : e.name, how: e.note });
  };
  // Scrolled back past it: the line about what ran goes too.
  useEffect(() => {
    setRan((r) => (r && r.scene !== SHOTS[shot].scene ? null : r));
  }, [shot]);

  const s = SHOTS[shot];
  const card = SCENES[s.scene].place ? SCENES[s.scene] : null;
  const fromRight = card?.place === "right" || card?.place === "high-right";
  const close = s.look === "pointer";
  // The opening title holds while its scene rests, and leaves as the first card comes in.
  const introOpacity = useTransform(t, (v) => 1 - clamp((v - STARTS[1]) / 0.3));
  const crewOpacity = useTransform(t, (v) => clamp((v - (STARTS[LAST] + 0.2)) / 0.6));
  const crewY = useTransform(t, (v) => 24 * (1 - clamp((v - (STARTS[LAST] + 0.2)) / 0.6)));

  return (
    <section id="overlay" className="cinema bg-bg">
      <div ref={track} style={{ height: `${N * HOLD + 100}vh` }} className="relative">
        <div ref={stage} className="sticky top-0 h-dvh overflow-hidden">
          {/* The world: the real overlay, wherever the camera has put it. */}
          <motion.div
            style={{ x, y, scale, width: WORLD.w, height: WORLD.h }}
            animate={{ opacity: shot === LAST ? 0 : 1 }}
            transition={{ duration: 0.5 }}
            className="absolute top-0 left-0 origin-top-left"
          >
            <Sandbox
              ref={overlay}
              os={os}
              title="The NerveDeck overlay, acting out its own tour as you scroll"
              query={{ interactive: "0", cursor: "1", cam: "1", theme: "nervedeck-dark" }}
              className="pointer-events-none size-full"
              onEvent={onEvent}
            />
          </motion.div>

          {/* The light: everything falls away from the point on show, more so in a close shot. */}
          <motion.div
            aria-hidden
            animate={{ opacity: close ? 1 : card ? 0.6 : 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(circle at var(--ax, 50%) var(--ay, 50%), transparent 0, transparent 13%, rgba(0,0,0,.86) 56%)" }}
          />
          {/* The mark: once the camera has it, a ring closes on the item the card is about. */}
          <AnimatePresence>
            {close && on && settled && (
              <motion.span
                key={s.scene}
                aria-hidden
                initial={{ opacity: 0, scale: 1.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.25 }}
                transition={{ duration: 0.55, ease: EASE }}
                style={{ width: ringSize, height: ringSize, left: "var(--ax)", top: "var(--ay)", x: "-50%", y: "-50%" }}
                className="pointer-events-none absolute rounded-full ring-1 ring-ink/70 outline outline-offset-[10px] outline-ink/15"
              />
            )}
          </AnimatePresence>

          {/* The opening title. */}
          <motion.div style={{ opacity: introOpacity }} className="absolute inset-x-0 top-[calc(52px+5vh)] px-5 text-center">
            <p className="t-eyebrow">The overlay</p>
            <h2 className="t-headline mt-2">Meet everything on it.</h2>
            <p className="t-lead mx-auto mt-4 max-w-[600px]">
              Press <Keys keys={keys} />, a mouse button or a knob, and it opens under your cursor.
            </p>
          </motion.div>

          {/* The title cards: who this is, and what it does. */}
          <AnimatePresence mode="wait">
            {card && (
              <motion.div
                key={s.scene}
                initial="out"
                animate="in"
                exit="gone"
                variants={{ in: { transition: { staggerChildren: 0.07 } }, gone: { opacity: 0, transition: { duration: 0.22 } } }}
                className={`absolute inset-x-5 bottom-[6vh] isolate text-center md:w-[min(36vw,480px)] md:text-left ${CARD_AT[card.place!]}`}
              >
                {/* Ground for the card: whatever of the overlay passes behind it stays behind it. */}
                <span aria-hidden className="absolute -inset-x-[30%] -inset-y-[35%] -z-10 bg-[radial-gradient(ellipse_closest-side,rgba(0,0,0,.96)_55%,transparent)]" />
                {[
                  <p key="no" className="text-[clamp(56px,9vw,132px)] leading-[0.9] font-bold tracking-[-0.05em] text-ink/15 tabular-nums max-md:hidden">{card.no}</p>,
                  <p key="kind" className="mt-3 text-[13px] font-semibold tracking-[0.2em] text-ink-2 uppercase">
                    <span className="md:hidden">{card.no ? `${card.no} · ` : ""}</span>
                    {card.kind}
                  </p>,
                  <h3 key="title" className="mt-2 text-[clamp(30px,3.8vw,56px)] leading-[1.04] font-bold tracking-[-0.03em] text-balance">{card.title}</h3>,
                  <p key="body" className="mt-3 text-[clamp(15px,1.45vw,20px)] leading-snug text-ink-2 text-pretty md:mt-4">{card.body}</p>,
                ].map((line) => (
                  <motion.div key={line.key} variants={{ out: { opacity: 0, x: fromRight ? 28 : -28 }, in: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } } }}>
                    {line}
                  </motion.div>
                ))}
                {/* A hairline runs out from the card toward the overlay. */}
                <motion.span aria-hidden variants={{ out: { scaleX: 0 }, in: { scaleX: 1, transition: { duration: 0.9, ease: EASE } } }} className="mt-5 block h-px origin-left bg-linear-to-r from-ink/50 to-transparent max-md:hidden" />
                {/* What it just did, and how NerveDeck did it. */}
                <p className="mt-3 min-h-[2.6em] text-[12px] leading-snug text-ink-3 md:mt-4 md:text-[14px]" aria-live="polite">
                  {ran && ran.scene === s.scene && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
                      <span className="mr-2 inline-block size-1.5 translate-y-[-2px] rounded-full bg-green" />
                      <b className="font-semibold text-ink">{ran.title}</b>
                      {ran.how && <span> · {ran.how}</span>}
                    </motion.span>
                  )}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* The line-up: as many profiles as you like, each with its key and its rule. */}
          <motion.div style={{ opacity: crewOpacity, y: crewY }} className="absolute inset-0 flex flex-col items-center justify-center px-5 pt-[52px]">
            <div className="w-full max-w-[860px] text-center">
              <p className="t-eyebrow">Profiles</p>
              <h3 className="t-headline mt-2 text-[clamp(30px,4.6vw,58px)]">As many overlays as you like.</h3>
              <p className="mx-auto mt-3 max-w-[620px] text-[clamp(15px,1.5vw,19px)] leading-snug text-ink-2">
                Give each profile a key of its own. Or press <Keys keys={keys} /> for all of them: it opens the one whose rule fits, and the default when none does.
              </p>
              <ul className="mt-6 border-b border-line-soft sm:mt-9">
                {CREW.map((m, i) => (
                  <Member key={m.name} i={i} t={t} mods={keys.slice(0, -1)} />
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.span aria-hidden style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 bottom-0 block h-[2px] origin-left bg-ink/40" />
        </div>
      </div>
    </section>
  );
}
