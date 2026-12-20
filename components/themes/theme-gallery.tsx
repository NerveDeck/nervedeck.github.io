"use client";

// The theme gallery: the real overlay (public/sandbox) on a stage at the top, every theme as a card
// under it. Picking a card puts that theme on the stage; its presets are chips beside it.
import { AnimatePresence, motion } from "motion/react";
import { Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Sandbox, type SandboxEvent, type SandboxHandle } from "@/components/site/sandbox";

export type ThemeCard = {
  id: string;
  name: string;
  description: string;
  presets: string[];
  background: string;
  builtin: boolean;
  preview: string | null;
  version: string | null;
  author: string | null;
  zipUrl: string | null;
};

const W = 760, H = 540;

/** `initial`: the theme to open on; `/themes?t=void` picks another once the page has loaded (the site is static). */
export function ThemeGallery({ themes, initial }: { themes: ThemeCard[]; initial: string }) {
  const [id, setId] = useState(initial);
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("t");
    if (t && themes.some((c) => c.id === t)) setId(t);
  }, [themes]);
  const [preset, setPreset] = useState<string | null>(null);
  const theme = themes.find((t) => t.id === id) ?? themes[0];
  const overlay = useRef<SandboxHandle>(null);
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  // The frame loads with `initial`; theme changes are sent only once it's ready, and the overlay is
  // opened only after the theme in effect has applied (a switch mid-open leaves it closed).
  const ready = useRef(false);
  const isOpen = useRef(false);
  const current = useRef({ id, preset });
  current.current = { id, preset };
  const [toast, setToast] = useState<{ n: number; title: string; body: string } | null>(null);

  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const openOverlay = () => overlay.current?.send({ cmd: "run", steps: [["setPointer", { x: 0.5, y: 0.5 }], ["open", "desktop"]] });

  useEffect(() => {
    if (!ready.current) return;
    overlay.current?.send({ cmd: "theme", theme: id, preset }).then(() => {
      if (!isOpen.current) openOverlay();
    });
  }, [id, preset]);

  const pick = (t: ThemeCard) => {
    setId(t.id);
    setPreset(null);
    const url = new URL(location.href);
    url.searchParams.set("t", t.id);
    history.replaceState(null, "", url);
    const top = stage.current!.getBoundingClientRect().top;
    if (top < 40 || top > innerHeight * 0.4) scrollTo({ top: scrollY + top - 72, behavior: "smooth" });
  };

  const onEvent = (e: SandboxEvent) => {
    if (e.kd === "ready" && !ready.current) {
      ready.current = true;
      // A pick made while the frame was loading.
      const { id: t, preset: p } = current.current;
      const apply = t !== initial || p ? overlay.current!.send({ cmd: "theme", theme: t, preset: p }) : Promise.resolve();
      apply.then(openOverlay);
    }
    if (e.kd === "opened") isOpen.current = true;
    if (e.kd === "closed") isOpen.current = false;
    if (e.kd === "executed") setToast({ n: Date.now(), title: e.value != null ? `${e.name} · ${e.value}%` : e.label !== e.name ? e.label : e.name, body: e.note || "Done" });
  };
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <div>
      <div ref={stage} className="grid items-center gap-8 lg:grid-cols-[1fr_300px]">
        <div className="screen">
          <div ref={box} className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
            <div className="absolute top-0 left-0" style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
              <div className="absolute inset-0 transition-[background] duration-700" style={{ background: theme.background }} />
              <Sandbox
                ref={overlay}
                os="macos"
                lazy={false}
                title="The NerveDeck overlay in the chosen theme: click anywhere to open it"
                query={{ interactive: "1", theme: initial }}
                className="size-full"
                onEvent={onEvent}
              />
              <AnimatePresence>
                {toast && (
                  <motion.div
                    key={toast.n}
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="pointer-events-none absolute top-5 right-5 w-[230px] rounded-xl bg-[#1d1d1f]/85 px-4 py-2.5 text-[13px] text-white shadow-[0_8px_32px_rgba(0,0,0,.4)] backdrop-blur-xl"
                  >
                    <p className="font-semibold">{toast.title}</p>
                    <p className="opacity-70">{toast.body}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div>
          <p className="text-[13px] text-ink-3">{theme.builtin ? "Built in" : `${theme.author ?? "NerveDeck"}${theme.version ? ` · v${theme.version}` : ""}`}</p>
          <h2 className="mt-1 text-[32px] leading-tight font-bold tracking-[-0.025em]">{theme.name}</h2>
          <p className="mt-2 text-[15px] text-ink-2">{theme.description}</p>
          {theme.presets.length > 0 && (
            <div className="mt-5">
              <p className="text-[13px] font-medium text-ink-2">Presets</p>
              <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label={`${theme.name} presets`}>
                {[null, ...theme.presets].map((p) => (
                  <button
                    key={p ?? "default"}
                    type="button"
                    aria-pressed={preset === p}
                    onClick={() => setPreset(p)}
                    className="h-8 rounded-full px-3.5 text-[13px] font-medium transition-colors aria-pressed:bg-ink aria-pressed:text-bg aria-[pressed=false]:bg-fill aria-[pressed=false]:hover:bg-fill-2"
                  >
                    {p ?? "Default"}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="mt-7">
            {theme.builtin ? (
              <p className="text-[14px] text-ink-2">Comes with NerveDeck. Pick it in Overlays → Themes.</p>
            ) : (
              <>
                {theme.zipUrl && (
                  <a href={theme.zipUrl} className="btn btn-quiet btn-sm" download>
                    <Download className="size-4" aria-hidden /> Download .zip
                  </a>
                )}
                <p className="mt-3 text-[13px] text-ink-3">Or in NerveDeck: Overlays → Themes, then Get.</p>
              </>
            )}
          </div>
          <p className="mt-6 text-[13px] text-ink-3">Click the screen to open the overlay, point at a slice, right-click to go back.</p>
        </div>
      </div>

      <ul className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {themes.map((t) => (
          <li key={t.id}>
            <button
              type="button"
              aria-pressed={t.id === id}
              onClick={() => pick(t)}
              className="group block w-full rounded-[22px] text-left outline-offset-4 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div
                className={`relative aspect-square overflow-hidden rounded-[22px] transition-shadow ${t.id === id ? "shadow-[0_0_0_3px_var(--blue)]" : "shadow-[0_0_0_.5px_var(--hairline)]"}`}
                style={{ background: t.background }}
              >
                {t.preview && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={t.preview} alt="" loading="lazy" className="size-full object-cover" />
                )}
                {t.builtin && <span className="absolute top-2.5 left-2.5 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur">Built in</span>}
              </div>
              <p className="mt-2.5 px-1 text-[15px] font-semibold tracking-tight">{t.name}</p>
              <p className="px-1 text-[12px] text-ink-3">{t.presets.length ? `${t.presets.length + 1} looks` : "One look"}</p>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
