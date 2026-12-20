"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Reveal } from "@/components/site/reveal";
import { FAQ } from "@/lib/content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-bg py-28 sm:py-36">
      <div className="mx-auto max-w-[820px] px-5">
        <Reveal>
          <h2 className="t-headline">Questions.</h2>
        </Reveal>
        <ul className="mt-10 border-t border-line">
          {FAQ.map((f, i) => (
            <li key={f.q} className="border-b border-line">
              <button
                type="button"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-[21px] font-semibold tracking-tight"
              >
                {f.q}
                <motion.svg animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.3 }} viewBox="0 0 24 24" className="size-6 shrink-0 text-ink-2" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden>
                  <path d="M12 5v14M5 12h14" />
                </motion.svg>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[680px] pb-7 text-[17px] text-ink-2">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
