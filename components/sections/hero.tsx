"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  Bug, Camera, CircleDot, Code, GitBranch, Heart, Mic, Music, Play, Radio, RadioTower, Repeat, Save, Search, Shuffle, SkipBack, SkipForward,
  SquareTerminal, Video, Volume2, type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ThemePhone, type DeckCell } from "@/components/phone/screens";
import { DownloadButton, Requires } from "@/components/site/download";
import { Sandbox, type SandboxEvent, type SandboxHandle } from "@/components/site/sandbox";

const EASE = [0.16, 1, 0.3, 1] as const;

// ── What the desk acts out ──────────────────────────────────────────────────────────────────
// Whatever is in front decides what the overlay and the deck hold: each app below has an overlay profile
// of its own (opened in the real overlay, public/sandbox) and a deck page. Kinds of app only, no
// names: the homepage doesn't promise plugins for named apps.
type Ring = { id: string; name: string; icon: string; items: [string, string][] };
type Scene = { app: string; ring: Ring; deck: DeckCell[]; window: (t: number) => ReactNode };

const ring = (id: string, name: string, icon: string, items: [string, string][]): Ring => ({ id: `hero-${id}`, name, icon, items });
/** A ring as the overlay stores it (sandbox/src/profiles.js shapes). */
const profileOf = (r: Ring) => ({
  id: r.id,
  name: r.name,
  icon: r.icon,
  items: r.items.map(([label, icon], i) => ({ id: `${r.id}-${i}`, label, icon, kind: { type: "key", plugin: "nervedeck-actions", action_type: "demo", inputs: {} } })),
});
const c = (label: string, icon: LucideIcon): DeckCell => ({ label, icon });

const SCENES: Scene[] = [
  {
    app: "Code editor",
    ring: ring("code", "Code", "code", [["Run", "play"], ["Debug", "bug"], ["Terminal", "square-terminal"], ["Branch", "git-branch"], ["Search", "search"], ["Save all", "save-all"], ["Format", "wand-sparkles"], ["Split", "columns-2"]]),
    deck: [c("Run", Play), c("Debug", Bug), c("Term", SquareTerminal), c("Branch", GitBranch), c("Search", Search), c("Save", Save), c("Code", Code), c("Step", SkipForward), null, null, null, null, c("Prev", SkipBack), c("Rec", CircleDot), c("Mic", Mic), c("More", Repeat)],
    window: () => <CodeWindow />,
  },
  {
    app: "Streaming studio",
    ring: ring("stream", "Streaming", "radio-tower", [["Go Live", "radio"], ["Record", "circle-dot"], ["Mic", "mic"], ["Camera", "video"], ["Starting", "timer"], ["Gameplay", "gamepad-2"], ["BRB", "coffee"], ["Clip", "scissors"]]),
    deck: [c("Live", Radio), c("Rec", CircleDot), c("Mic", Mic), c("Cam", Video), c("Scene", Camera), c("Tower", RadioTower), c("Clip", Repeat), c("Mute", Volume2), null, null, null, null, null, null, null, null],
    window: (t) => <StreamWindow t={t} />,
  },
  {
    app: "Music player",
    ring: ring("music", "Music", "music", [["Play", "play"], ["Next", "skip-forward"], ["Previous", "skip-back"], ["Like", "heart"], ["Shuffle", "shuffle"], ["Repeat", "repeat"], ["Volume", "volume-2"], ["Playlists", "list-music"]]),
    deck: [c("Prev", SkipBack), c("Play", Play), c("Next", SkipForward), c("Like", Heart), c("Shuffle", Shuffle), c("Repeat", Repeat), c("Music", Music), c("Vol", Volume2), null, null, null, null, c("Mic", Mic), c("Cam", Video), c("Live", Radio), c("Rec", CircleDot)],
    window: (t) => <MusicWindow t={t} />,
  },
];
/** The default theme only, on the overlay and the phone: themes have their own showcase further down. */
const THEME = "nervedeck-dark";
/** Seconds each app stays in front. */
const HOLD = 4.2;

// ── The computer's screen (drawn at 800 × 500, OS-neutral) ───────────────────────────────────
const SCREEN = { w: 800, h: 500 };
function Window({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="absolute overflow-hidden rounded-[10px] bg-[#1c1c1e] shadow-[0_18px_50px_rgba(0,0,0,.45),0_0_0_.5px_rgba(255,255,255,.14)]" style={{ left: 70, top: 46, width: 660, height: 400 }}>
      <div className="flex h-[30px] items-center justify-center border-b border-white/[.06] bg-[#232325] text-[12px] font-semibold text-[#c7c7cc]">{title}</div>
      <div className="absolute inset-x-0 top-[30px] bottom-0">{children}</div>
    </div>
  );
}
const CODE: [number, string, number][] = [
  [0, "#c586c0", 70], [0, "#9cdcfe", 160], [1, "#dcdcaa", 120], [2, "#ce9178", 220], [2, "#9cdcfe", 90], [1, "#4ec9b0", 140], [0, "#c586c0", 60],
  [1, "#9cdcfe", 200], [2, "#b5cea8", 80], [2, "#ce9178", 170], [1, "#dcdcaa", 110], [0, "#6a9955", 260], [0, "#c586c0", 90], [1, "#9cdcfe", 150],
];
function CodeWindow() {
  return (
    <Window title="main.rs · project">
      <div className="absolute inset-y-0 left-0 w-[150px] border-r border-white/[.06] bg-[#18181a] p-3">
        {["src", "main.rs", "overlay.rs", "deck.rs", "tests", "Cargo.toml"].map((f, i) => (
          <div key={f} className={`mb-1.5 rounded px-2 py-1 text-[11px] ${i === 1 ? "bg-white/10 text-white" : "text-[#8e8e93]"}`} style={{ paddingLeft: i && i < 4 ? 18 : 8 }}>{f}</div>
        ))}
      </div>
      <div className="absolute inset-y-0 right-0 left-[150px] p-4">
        {CODE.map(([indent, color, w], i) => (
          <div key={i} className="mb-[9px] flex items-center gap-3">
            <span className="w-4 text-right text-[10px] text-[#5d5e66] tabular-nums">{i + 1}</span>
            <span className="h-[7px] rounded" style={{ marginLeft: indent * 18, width: w, background: color, opacity: 0.75 }} />
          </div>
        ))}
      </div>
    </Window>
  );
}
function StreamWindow({ t }: { t: number }) {
  return (
    <Window title="Studio · Gameplay">
      <div className="absolute top-3 right-3 left-3 h-[250px] overflow-hidden rounded-lg bg-[linear-gradient(160deg,#2a1b4a,#6b2d6b_45%,#e0794a)]">
        <div className="absolute inset-x-0 bottom-0 h-[90px] bg-[#1a1030]" style={{ borderRadius: "50% 50% 0 0 / 60% 60% 0 0" }} />
        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-[#ff3b30] px-2.5 py-1 text-[11px] font-bold text-white">
          <span className="size-1.5 rounded-full bg-white" style={{ opacity: Math.sin(t * 5) > 0 ? 1 : 0.4 }} /> LIVE
        </div>
        <div className="absolute right-3 bottom-3 h-[70px] w-[110px] rounded-md bg-[linear-gradient(135deg,#3a3f52,#1c1e28)] ring-2 ring-white/70" />
      </div>
      <div className="absolute right-3 bottom-3 left-3 flex gap-2">
        {["Starting", "Gameplay", "Chatting", "BRB"].map((s, i) => (
          <div key={s} className={`flex h-[64px] flex-1 items-end rounded-md p-2 text-[11px] font-semibold ${i === 1 ? "bg-[#0a84ff]/25 text-white ring-1 ring-[#0a84ff]" : "bg-white/[.06] text-[#8e8e93]"}`}>{s}</div>
        ))}
      </div>
    </Window>
  );
}
function MusicWindow({ t }: { t: number }) {
  return (
    <Window title="Music">
      <div className="absolute top-8 left-8 size-[230px] rounded-xl bg-[linear-gradient(135deg,#ff9a8b,#a18cd1_50%,#5ee7df)] shadow-[0_20px_40px_rgba(0,0,0,.4)]" />
      <div className="absolute top-12 right-8 left-[300px]">
        <div className="text-[13px] text-[#8e8e93]">Now playing</div>
        <div className="mt-1 text-[30px] leading-tight font-bold tracking-tight text-white">Slow Orbit</div>
        <div className="mt-1 text-[15px] text-[#c7c7cc]">The Night Lines</div>
        <div className="mt-8 h-1.5 rounded-full bg-white/15">
          <div className="h-full rounded-full bg-white" style={{ width: `${30 + ((t * 4) % 40)}%` }} />
        </div>
        <div className="mt-6 flex items-center gap-6 text-white">
          <SkipBack size={22} /><span className="grid size-12 place-items-center rounded-full bg-white text-black"><Play size={22} fill="currentColor" /></span><SkipForward size={22} />
        </div>
      </div>
    </Window>
  );
}

/**
 * The opening: the whole idea on one desk. A computer with the real overlay open over the app in
 * front, and a phone beside it showing the deck. Every few seconds another app comes to the front
 * and the overlay and the deck change with it, both in the default theme. Scrolling on
 * pushes in on the screen, until its overlay is the overlay film's first shot below.
 */
export function Hero() {
  const still = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const overlay = useRef<SandboxHandle>(null);
  const inView = useInView(stage, { amount: 0.3 });
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);
  const [t, setT] = useState(0);
  const scene = SCENES[step % SCENES.length];

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(p, [0, 1], ["0%", "-40%"]);
  const copyOpacity = useTransform(p, [0, 0.4], [1, 0]);
  // The camera moves in on the screen; the phone steps out to the side.
  const deskScale = useTransform(p, [0, 0.9], [1, 2.3]);
  const deskY = useTransform(p, [0, 0.9], ["0%", "-30%"]);
  const deskOpacity = useTransform(p, [0.55, 0.95], [1, 0]);
  const phoneX = useTransform(p, [0, 0.6], ["0%", "60%"]);
  const phoneOpacity = useTransform(p, [0.15, 0.5], [1, 0]);

  // The clock for the drawn windows, and the app in front.
  useEffect(() => {
    if (still || !inView) return;
    let raf = 0;
    const t0 = performance.now() - t * 1000;
    const tick = () => {
      setT((performance.now() - t0) / 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [still, inView]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (still || !inView || !ready) return;
    const id = setInterval(() => setStep((s) => s + 1), HOLD * 1000);
    return () => clearInterval(id);
  }, [still, inView, ready]);

  // The overlay follows: the new app's profile opens where the last one was.
  useEffect(() => {
    if (!ready) return;
    const d = overlay.current!;
    d.send({ cmd: "close" }).then(() => d.send({ cmd: "run", steps: [["setPointer", { x: 0.5, y: 0.47 }], ["open", scene.ring.id]] }));
  }, [ready, scene.ring.id]);

  const onEvent = (e: SandboxEvent) => {
    if (e.kd !== "ready") return;
    Promise.all(SCENES.map((s) => overlay.current?.send({ cmd: "profile", profile: profileOf(s.ring) }))).then(() => setReady(true));
  };

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section ref={ref} id="top" className="cinema relative -mt-[52px] flex min-h-[max(100svh,720px)] flex-col overflow-hidden bg-bg lg:flex-row lg:items-center lg:gap-[3vw] lg:px-[4vw] lg:pt-[52px]">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_100%,#1d2333,#000_70%)]" />

      <motion.div style={still ? undefined : { y: copyY, opacity: copyOpacity }} className="relative z-10 mx-auto max-w-[980px] px-5 pt-[calc(52px+5vh)] text-center lg:mx-0 lg:w-[34%] lg:max-w-[520px] lg:shrink-0 lg:px-0 lg:pt-0 lg:text-left">
        <motion.p {...rise(0)} className="t-eyebrow">NerveDeck</motion.p>
        <motion.h1 {...rise(0.06)} className="t-hero mt-3 lg:!text-[clamp(52px,4.6vw,80px)]">Everything, one flick away.</motion.h1>
        <motion.p {...rise(0.14)} className="t-lead mx-auto mt-6 max-w-[660px] lg:mx-0">
          An overlay under your cursor, and your phone as a deck, a trackpad, a keyboard, a clicker and a controller. Both know which app you&rsquo;re in.
        </motion.p>
        <motion.div {...rise(0.22)} className="mt-9 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 lg:justify-start">
          <DownloadButton />
        </motion.div>
        <motion.div {...rise(0.3)}>
          <p className="mt-5 text-[14px] text-ink-2">
            Free. No account or card.
          </p>
          <Requires className="mt-1" tone="text-ink-3" />
        </motion.div>
      </motion.div>

      {/* The desk: the computer with the real overlay, the phone with the deck, in the default theme. */}
      {/* Sized from the height the copy leaves: the whole desk is in the first screen. */}
      <motion.div {...rise(0.4)} className="relative z-0 mx-auto mt-auto w-[min(1000px,92vw,calc((100svh-470px)*1.9))] lg:mx-0 lg:mt-0 lg:w-auto lg:max-w-[calc((100svh-120px)*1.75)] lg:min-w-0 lg:flex-1">
      <motion.div
        ref={stage}
        style={still ? undefined : { scale: deskScale, y: deskY, opacity: deskOpacity }}
        className="relative origin-[45%_40%] pt-4 pb-16 will-change-transform"
      >
        <div className="relative w-[82%]">
          <div className="rounded-[14px] bg-[#0b0b0c] p-[1.2%] shadow-[0_30px_80px_rgba(0,0,0,.6),0_0_0_1px_rgba(255,255,255,.1)]">
            <Screen>
              {/* Wallpaper: Alexander X. on Unsplash (Unsplash License), see /credits. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/playground-wallpaper.jpg" alt="" className="absolute inset-0 size-full object-cover" fetchPriority="high" />
              <motion.div key={scene.app} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="absolute inset-0">
                {scene.window(t)}
              </motion.div>
              <div className="pointer-events-none absolute inset-0">
                <Sandbox ref={overlay} os="macos" lazy={false} title="The NerveDeck overlay, open over the app in front" query={{ interactive: "0", theme: THEME }} className="size-full" onEvent={onEvent} />
              </div>
            </Screen>
          </div>
          <div className="mx-auto h-[38px] w-[11%] bg-[linear-gradient(#3a3a3c,#232325)] [clip-path:polygon(18%_0,82%_0,92%_100%,8%_100%)]" />
          <div className="mx-auto h-[8px] w-[28%] rounded-t-[6px] rounded-b-[3px] bg-[linear-gradient(#48484a,#2c2c2e)] shadow-[0_14px_30px_rgba(0,0,0,.5)]" />
        </div>
        <motion.div style={still ? undefined : { x: phoneX, opacity: phoneOpacity }} className="absolute right-0 bottom-10 w-[18%]">
          {/* A light halo behind and a lit metal edge: a black phone on a near-black backdrop would vanish otherwise. */}
          <div aria-hidden className="pointer-events-none absolute -inset-[22%] rounded-full bg-[radial-gradient(closest-side,rgba(150,170,220,.28),rgba(150,170,220,.08)_60%,transparent)] blur-xl" />
          <div className="relative rounded-[16%/7.5%] p-[2px] shadow-[0_0_0_1px_rgba(255,255,255,.08),0_0_40px_rgba(140,160,210,.18)] [background:linear-gradient(150deg,rgba(255,255,255,.55),rgba(255,255,255,.12)_30%,rgba(255,255,255,.06)_60%,rgba(255,255,255,.35))]">
            <ThemePhone theme={THEME} mode="deck" cells={scene.deck} cellsKey={scene.app} />
          </div>
        </motion.div>
      </motion.div>
      </motion.div>

      <motion.div {...rise(0.7)} style={still ? undefined : { opacity: copyOpacity }} className="z-10 flex justify-center px-5 max-lg:relative max-lg:-mt-10 max-lg:pb-6 lg:absolute lg:inset-x-0 lg:bottom-5">
        <p className="flex items-center gap-3 rounded-full bg-black/55 px-4 py-2 text-[14px] text-ink-2 backdrop-blur-xl">
          <span>
            <b className="font-semibold text-ink">{scene.app}</b> in front: the overlay and the deck follow.
          </span>
          <a href="#overlay" className="link">See it work <span aria-hidden>↓</span></a>
        </p>
      </motion.div>
    </section>
  );
}

/** The computer's screen: drawn at 800 × 500 and scaled to the bezel's width. */
function Screen({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setK(el.clientWidth / SCREEN.w));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="relative overflow-hidden rounded-[8px] bg-black" style={{ aspectRatio: `${SCREEN.w} / ${SCREEN.h}` }}>
      {k > 0 && (
        <div className="absolute top-0 left-0" style={{ width: SCREEN.w, height: SCREEN.h, transform: `scale(${k})`, transformOrigin: "0 0" }}>
          {children}
        </div>
      )}
    </div>
  );
}
