"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { DownloadButton, Requires } from "@/components/site/download";
import { useVisitor } from "@/components/site/platform";
import { Reveal } from "@/components/site/reveal";
import { platformFor } from "@/lib/content";

/** The last door, full bleed: the wallpaper settles as it scrolls in, the way in on top of it. */
export function Closing() {
  const v = useVisitor();
  const keys = v === "all" ? null : platformFor(v).keys;
  const still = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(p, [0, 1], [1.3, 1.02]);
  const y = useTransform(p, [0, 1], ["-12%", "0%"]);
  return (
    <section ref={ref} id="download" className="cinema relative overflow-hidden bg-bg py-36 text-center sm:py-48">
      <motion.div aria-hidden style={still ? undefined : { scale, y }} className="absolute inset-0 will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/playground-wallpaper.jpg" alt="" loading="lazy" className="size-full object-cover object-[50%_70%]" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(#000,rgba(0,0,0,.45)_30%,rgba(0,0,0,.55))]" />
      <Reveal className="relative mx-auto max-w-[820px] px-5">
        {keys && (
          <div className="mx-auto mb-8 flex w-fit items-center gap-2 text-[20px]">
            {keys.map((k) => (
              <span key={k} className="kbd">{k}</span>
            ))}
          </div>
        )}
        <h2 className="t-hero text-[clamp(44px,7vw,88px)]">Give it a press.</h2>
        <p className="t-lead mt-5">Free to download and use. No account needed.</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
          <DownloadButton />
        </div>
        <Requires className="mt-5" />
      </Reveal>
    </section>
  );
}
