"use client";

import { motion } from "motion/react";
import { useVisitor } from "@/components/site/platform";
import { Reveal } from "@/components/site/reveal";
import { platformFor } from "@/lib/content";

/**
 * What NerveDeck does natively, on the visitor's own system. The headline names no platform; the
 * rows are this visitor's system only (a Mac never reads about another one). Phones get rows that
 * name none.
 */
export function Native() {
  const v = useVisitor();
  const p = platformFor(v);
  return (
    <section id="desktop" className="bg-bg py-28 sm:py-36">
      <div className="mx-auto max-w-[1080px] px-5">
        <Reveal>
          <p className="t-eyebrow">Native</p>
          <h2 className="t-headline mt-2">At home on your desktop.</h2>
          <p className="t-lead mt-5 max-w-[680px]">
            NerveDeck uses your system&apos;s own interfaces, not pretend keystrokes. A shortcut is the last resort, never the plan.
          </p>
        </Reveal>

        <ol className="mt-16 border-t border-line">
          {p.native.map((n, i) => (
            <motion.li
              key={`${v}-${n.title}`}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-2 border-b border-line py-8 sm:flex-row sm:items-baseline sm:gap-10"
            >
              <span className="w-10 text-[17px] font-semibold text-ink-3 tabular-nums">0{i + 1}</span>
              <h3 className="text-[28px] font-bold tracking-tight sm:w-[42%] sm:text-[32px]">{n.title}</h3>
              <p className="flex-1 text-[19px] text-ink-2">{n.body}</p>
            </motion.li>
          ))}
        </ol>
        <p className="mt-8 text-[15px] text-ink-3">
          {p.requires}. {p.install}
        </p>
      </div>
    </section>
  );
}
