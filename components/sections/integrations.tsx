"use client";

import Link from "next/link";
import { DynamicIcon, type IconName } from "lucide-react/dynamic";
import { OrbitStage } from "@/components/sections/orbit-stage";
import { Reveal } from "@/components/site/reveal";
import { SHOWCASE } from "@/lib/content";

type Item = (typeof SHOWCASE)[number];

/** A kind of plugin: opens the plugin gallery on that kind's category. */
function Tile({ name, what, icon, category }: Item) {
  return (
    <Link
      href={`/plugins?c=${category}`}
      aria-label={`${name} plugins: ${what}`}
      className="group relative grid size-[64px] place-items-center rounded-[18px] bg-surface text-ink shadow-[var(--shadow-card),0_0_0_.5px_var(--hairline)] transition-transform duration-300 outline-none hover:scale-110 focus-visible:scale-110 focus-visible:ring-2 focus-visible:ring-[var(--link)]"
    >
      <DynamicIcon name={icon as IconName} className="size-7" strokeWidth={1.75} aria-hidden fallback={() => <span className="size-7" />} />
      <span className="pointer-events-none absolute top-full left-1/2 z-10 mt-2 w-max max-w-[200px] -translate-x-1/2 rounded-xl bg-ink px-3 py-2 text-center text-[12px] leading-tight text-bg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <b className="block">{name}</b>
        {what}
        <span className="mt-1 block font-semibold opacity-70">See plugins ›</span>
      </span>
    </Link>
  );
}

/**
 * Icons on a slowly turning ring; each counter-turns so it stays upright. The ring also opens out
 * and turns with the scroll (`burst` names the variable OrbitStage drives it with).
 */
function Ring({ items, radius, seconds, burst, reverse = false }: { items: Item[]; radius: number; seconds: number; burst: string; reverse?: boolean }) {
  return (
    <div
      className="orbit absolute top-1/2 left-1/2"
      style={{ "--dur": `${seconds}s`, "--dir": reverse ? "reverse" : "normal", "--sign": reverse ? -1 : 1, "--burst": `var(${burst})` } as React.CSSProperties}
      aria-hidden={false}
    >
      {items.map((it, i) => {
        const a = (360 / items.length) * i;
        return (
          <div key={it.name} className="absolute" style={{ transform: `rotate(${a}deg) translateY(-${radius}px) rotate(${-a}deg)` }}>
            <div className="orbit-counter">
              <div className="orbit-tile">
                <Tile {...it} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Integrations() {
  // The showcase, not the catalog: kinds of plugin until the launch set is settled (lib/content.ts).
  const inner = SHOWCASE.slice(0, 6);
  const outer = SHOWCASE.slice(6);
  return (
    <section id="plugins" className="relative overflow-hidden bg-bg-alt py-28 sm:py-36">
      <style>{`
        .orbit { animation: orbit-spin var(--dur) linear infinite; animation-direction: var(--dir); scale: calc(0.3 + 0.7 * var(--burst)); opacity: var(--burst); rotate: calc(var(--turn) * var(--sign)); }
        .orbit-tile { rotate: calc(var(--turn) * var(--sign) * -1); }
        .orbit-line { scale: calc(0.3 + 0.7 * var(--burst)); opacity: var(--burst); }
        .orbit-hub { scale: calc(0.72 + 0.28 * var(--burst-a)); }
        .orbit-counter { animation: orbit-spin var(--dur) linear infinite; animation-direction: var(--dir); animation-name: orbit-unspin; }
        @keyframes orbit-spin { to { transform: rotate(360deg); } }
        @keyframes orbit-unspin { from { transform: translate(-50%, -50%) rotate(0deg); } to { transform: translate(-50%, -50%) rotate(-360deg); } }
        .orbit-stage:hover .orbit, .orbit-stage:hover .orbit-counter { animation-play-state: paused; }
      `}</style>
      <Reveal className="mx-auto max-w-[760px] px-5 text-center">
        <p className="t-eyebrow">Plugins</p>
        <h2 className="t-headline mt-2">Not shortcuts. Real connections.</h2>
        <p className="t-lead mt-5">
          Plugins talk to each app the way the app expects, over its own connection or an extension. So a button works
          while another window has focus, and it shows what&apos;s true right now: muted, live, playing.
        </p>
        <Link href="/plugins" className="link mt-6 text-[17px]">
          See every plugin <span aria-hidden>›</span>
        </Link>
      </Reveal>

      <OrbitStage className="orbit-stage relative mx-auto -mb-[480px] mt-4 h-[960px] w-full max-w-[1000px] origin-top scale-[0.5] sm:-mb-[192px] sm:scale-[0.8] md:mb-0 md:scale-100">
        <div className="orbit-line absolute top-1/2 left-1/2 size-[540px] -translate-1/2 rounded-full border border-line" style={{ "--burst": "var(--burst-a)" } as React.CSSProperties} />
        <div className="orbit-line absolute top-1/2 left-1/2 size-[820px] -translate-1/2 rounded-full border border-line-soft" style={{ "--burst": "var(--burst-b)" } as React.CSSProperties} />
        <div className="orbit-hub absolute top-1/2 left-1/2 -translate-1/2">
          <video
            src="/media/overlay-themes.webm"
            poster="/media/overlay.png"
            autoPlay
            muted
            loop
            playsInline
            className="size-[300px]"
            aria-label="The NerveDeck overlay changing themes"
          />
        </div>
        <Ring items={inner} radius={270} seconds={70} burst="--burst-a" />
        <Ring items={outer} radius={410} seconds={110} burst="--burst-b" reverse />
      </OrbitStage>
    </section>
  );
}
