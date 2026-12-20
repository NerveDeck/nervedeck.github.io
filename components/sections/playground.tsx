"use client";

// The themes showcase and playground: the real overlay (public/sandbox, the app's own code on sample data)
// on a desktop wallpaper, for visitors to drive. The screen pins as large as the window allows and
// scrolling steps through the themes; the row above it jumps to any one. A flat screen (no 3D):
// drawn at 960 × 620 points (a small desktop, so the overlay is large enough to read a theme by) and
// scaled to fit.
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/site/reveal";
import { Sandbox, type SandboxEvent, type SandboxHandle } from "@/components/site/sandbox";
import { ThemePhone } from "@/components/phone/screens";
import type { ThemeInfo } from "@/lib/registry";

const W = 960, H = 620;
/** A few to scroll through (the ones the registry still lists); the rest are a link away. */
const THEME_ORDER = ["nervedeck-dark", "frost", "halo", "nervedeck-light", "aurora", "neon-grid", "ember", "lucid", "void"];
const SHOWN = 7;
/** Scroll per theme, in viewport heights. */
const STEP = 26;

type Toast = { id: number; title: string; body: string };
let toastId = 0;

/** `themes`: every theme, read from the registry by the page (built-ins first). */
export function Playground({ themes }: { themes: ThemeInfo[] }) {
  const THEMES = THEME_ORDER.map((id) => themes.find((t) => t.id === id)).filter((t): t is ThemeInfo => Boolean(t)).slice(0, SHOWN);
  const N = THEMES.length;
  const overlay = useRef<SandboxHandle>(null);
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const [index, setIndex] = useState(0);
  const theme = THEMES[index].id;
  const [toasts, setToasts] = useState<Toast[]>([]);
  const opened = useRef(false);
  const isOpen = useRef(false);
  const track = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setIndex(Math.min(N - 1, Math.max(0, Math.floor(p * N)))));
  // The screen comes up small and settles to full size as it pins.
  const { scrollYProgress: arrive } = useScroll({ target: track, offset: ["start end", "start start"] });
  const grow = useTransform(arrive, [0, 1], [0.84, 1]);

  const pick = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY;
    const span = el.offsetHeight - innerHeight;
    scrollTo({ top: top + ((i + 0.5) / N) * span, behavior: "smooth" });
  };

  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    overlay.current?.send({ cmd: "theme", theme, preset: null });
    // A theme with no overlay on screen shows nothing: bring it back if the visitor closed it.
    if (opened.current && !isOpen.current) overlay.current?.send({ cmd: "run", steps: [["setPointer", { x: 0.5, y: 0.52 }], ["open", "desktop"]] });
    // Keep the theme on show in the middle of its row.
    const r = row.current;
    const tab = r?.children[index] as HTMLElement | undefined;
    if (r && tab) r.scrollTo({ left: tab.offsetLeft - (r.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [theme, index]);

  const onEvent = (e: SandboxEvent) => {
    // Ready: open the overlay in the middle, so there's something to try straight away.
    if (e.kd === "ready" && !opened.current) {
      opened.current = true;
      overlay.current?.send({ cmd: "run", steps: [["setPointer", { x: 0.5, y: 0.52 }], ["open", "desktop"]] });
    }
    if (e.kd === "opened") isOpen.current = true;
    if (e.kd === "closed") isOpen.current = false;
    if (e.kd !== "executed") return;
    const t = { id: ++toastId, title: e.value != null ? `${e.name} · ${e.value}%` : e.label !== e.name ? e.label : e.name, body: e.note || "Done" };
    setToasts((ts) => [t, ...ts].slice(0, 3));
    setTimeout(() => setToasts((ts) => ts.filter((x) => x.id !== t.id)), 3800);
  };

  return (
    <section id="try" className="bg-bg pt-28 sm:pt-36">
      <Reveal className="mx-auto max-w-[820px] px-5">
        <p className="t-eyebrow text-center">Make it yours</p>
        <h2 className="t-headline mt-2 text-center">One theme. Every screen.</h2>
        <p className="t-lead mx-auto mt-5 max-w-[680px] text-center">
          Pick a theme on your computer and the overlay, the deck and every phone mode take it on. This is the real overlay:
          click the screen to open it, and keep scrolling for a few favourites. Themes are HTML and CSS, so anyone can make one.
        </p>
        <p className="mt-5 text-center">
          <Link href="/themes" className="link text-[17px]">
            See all {themes.length} themes <span aria-hidden>›</span>
          </Link>
        </p>
      </Reveal>

      <div ref={track} style={{ height: `${N * STEP + 100}vh` }} className="relative mt-4">
        <div className="sticky top-0 flex h-dvh flex-col items-center justify-center px-3 pt-[52px] pb-[5vh] sm:px-5">
          {/* As large as fits under the nav with the theme row above it. */}
          <motion.div style={{ scale: grow, maxWidth: `min(1680px, calc((100dvh - 52px - 150px) * ${W} / ${H}))` }} className="w-full origin-top will-change-transform">
            <div ref={row} className="snap-row relative mx-auto mb-3 max-w-full gap-1 rounded-full bg-fill p-1 sm:w-fit" role="tablist" aria-label="Overlay theme">
              {THEMES.map((t, i) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={index === i}
                  onClick={() => pick(i)}
                  className="relative flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-3.5 text-[14px] font-medium text-ink-2 transition-colors aria-selected:text-ink"
                >
                  {index === i && <motion.span layoutId="pg-theme" className="absolute inset-0 rounded-full bg-[var(--thumb)] shadow-[0_1px_3px_rgba(0,0,0,.2)]" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                  <span className="relative size-3.5 rounded-full ring-1 ring-hairline" style={{ background: t.background }} />
                  <span className="relative whitespace-nowrap">{t.name}</span>
                </button>
              ))}
              <Link href="/themes" className="flex h-9 shrink-0 items-center rounded-full px-3.5 text-[14px] font-medium whitespace-nowrap text-link hover:underline">
                +{themes.length - N} more <span aria-hidden className="ml-1">›</span>
              </Link>
            </div>

            {/* The screen: a thin black bezel, like the laptop's. Phones in the same theme stand in front of it. */}
            <div className="relative">
            {/* The deck lies on its side, as on a desk; Mouse and Presenter stand upright. */}
            <div aria-hidden className="pointer-events-none absolute bottom-[-4%] left-[-4%] z-10 w-[24%] max-md:hidden">
              <ThemePhone theme={theme} mode="deck" landscape />
            </div>
            <div aria-hidden className="pointer-events-none absolute right-[-3%] bottom-[-4%] z-10 flex w-[21%] items-end gap-[6%] max-md:right-[-2%] max-md:w-[13%] max-md:gap-0">
              <div className="w-[47%] max-md:hidden"><ThemePhone theme={theme} mode="mouse" /></div>
              <div className="w-[47%] max-md:w-full"><ThemePhone theme={theme} mode="presenter" /></div>
            </div>
            <div className="screen">
              <div ref={box} className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
              <div className="absolute top-0 left-0" style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
                {/* Wallpaper: Alexander X. on Unsplash (Unsplash License), see /credits. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/media/playground-wallpaper.jpg" alt="" className="absolute inset-0 size-full object-cover" />
                <Sandbox ref={overlay} os="macos" title="The NerveDeck overlay: click anywhere on this screen to open it" query={{ interactive: "1", theme: THEMES[0].id }} className="size-full" onEvent={onEvent} />
                <div className="pointer-events-none absolute top-7 right-4 flex w-[250px] flex-col gap-2">
                  <AnimatePresence initial={false}>
                    {toasts.map((t) => (
                      <motion.div
                        key={t.id}
                        layout
                        initial={{ opacity: 0, x: 60, scale: 0.96 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 60 }}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="rounded-xl bg-[#1d1d1f]/85 px-4 py-2.5 text-[13px] text-white shadow-[0_8px_32px_rgba(0,0,0,.4)] backdrop-blur-xl"
                      >
                        <p className="font-semibold">{t.title}</p>
                        <p className="opacity-70">{t.body}</p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
              </div>
            </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
