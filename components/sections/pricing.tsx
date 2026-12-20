"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CompareTable } from "@/components/sections/compare";
import { DownloadButton } from "@/components/site/download";
import { Reveal } from "@/components/site/reveal";
import { COMPARE } from "@/lib/content";

/** The rows that make the case at a glance; the rest open in place. */
const SHORT = ["An overlay that opens under your cursor", "A deck of buttons on your desktop", "Phone and tablet remote", "Talks to apps directly", "Price"];

const INCLUDED = [
  "As many computers as you like",
  "The overlay, the deck and the phone remote",
  "Every plugin and every theme",
  "Every update. No account",
];

/** What it costs (nothing), and the comparison under it. */
export function Pricing() {
  const [all, setAll] = useState(false);
  const rows = all ? COMPARE : COMPARE.filter((r) => SHORT.includes(r.row));
  return (
    <section id="pricing" className="bg-bg-alt py-28 sm:py-36">
      <div className="mx-auto max-w-[980px] px-5">
        <Reveal className="text-center">
          <p className="t-eyebrow">Pricing</p>
          <h2 className="t-headline mt-2">Free. Yours to keep.</h2>
        </Reveal>

        <Reveal delay={0.05} className="mx-auto mt-12 flex max-w-[620px] flex-col items-center rounded-[28px] bg-surface p-9 text-center shadow-card sm:p-11">
          <p className="text-[clamp(40px,5vw,56px)] leading-none font-bold tracking-[-0.035em]">$0</p>
          <p className="mt-5 text-[19px] leading-snug text-ink-2">
            Everything unlocked. No licence, no trial, no account, no card.
          </p>
          <div className="mt-8">
            <DownloadButton />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mx-auto mt-12 flex max-w-[860px] flex-wrap justify-center gap-x-8 gap-y-3 text-[16px] text-ink-2">
            {INCLUDED.map((i) => (
              <li key={i} className="flex items-start gap-2.5">
                <svg viewBox="0 0 24 24" className="mt-[3px] size-[18px] shrink-0 text-blue" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12.5 10 17l9-10" />
                </svg>
                {i}
              </li>
            ))}
          </ul>
        </Reveal>

        <div id="compare" className="mt-24">
          <Reveal className="text-center">
            <h3 className="t-title">One app, where you&rsquo;d need two.</h3>
            <p className="mx-auto mt-3 max-w-[600px] text-[17px] text-ink-2">
              A radial menu gives you the overlay. A button deck gives you the grid. NerveDeck is both, and they share every plugin.
            </p>
          </Reveal>
          <div className="mt-8">
            <AnimatePresence initial={false}>
              <motion.div key={all ? "all" : "short"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
                <CompareTable rows={rows} />
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-6 text-center">
            <button type="button" onClick={() => setAll((a) => !a)} className="link text-[17px]">
              {all ? "Show less" : "See the full comparison"} <span aria-hidden>{all ? "‹" : "›"}</span>
            </button>
          </p>
          <p className="mt-4 text-center text-[13px] text-ink-3">What apps of each kind say about themselves, November 2026. Individual apps differ.</p>
        </div>
      </div>
    </section>
  );
}
