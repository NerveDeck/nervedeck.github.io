"use client";

import { motion } from "motion/react";
import { Reveal } from "@/components/site/reveal";
import { COMPARE, COMPARE_KINDS, type Cell } from "@/lib/content";

function Mark({ v, us }: { v: Cell; us: boolean }) {
  if (v === true)
    return (
      <svg viewBox="0 0 24 24" className={`mx-auto size-[22px] ${us ? "text-blue" : "text-ink-2"}`} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Yes">
        <path d="M5 12.5 10 17l9-10" />
      </svg>
    );
  if (v === false) return <span className="mx-auto block h-[2px] w-4 rounded-full bg-line" role="img" aria-label="No" />;
  return <span className={us ? "font-semibold text-ink" : "text-ink-2"}>{v}</span>;
}

/** The table: NerveDeck's column lifted off the page, rows coming in one by one with the scroll. */
export function CompareTable({ rows = COMPARE }: { rows?: typeof COMPARE }) {
  return (
    <div role="table" aria-label="NerveDeck compared with radial menu apps and button deck apps" className="relative">
      <Reveal y={0} aria-hidden className="absolute inset-y-0 left-0 w-1/3 rounded-[22px] bg-surface shadow-card sm:left-[34%] sm:w-[22%]" />
      <div role="row" className="relative grid grid-cols-3 items-end text-center text-[13px] font-semibold sm:grid-cols-[34%_22%_22%_22%] sm:text-[17px]">
        <span role="columnheader" className="max-sm:hidden" />
        {COMPARE_KINDS.map((k, i) => (
          <span key={k} role="columnheader" className={`px-2 pt-6 pb-4 ${i === 0 ? "text-ink" : "text-ink-2"}`}>{k}</span>
        ))}
      </div>
      {rows.map((r) => (
        <motion.div
          key={r.row}
          role="row"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -14% 0px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative grid grid-cols-3 items-center border-t border-line-soft text-center text-[13px] leading-tight sm:grid-cols-[34%_22%_22%_22%] sm:text-[15px]"
        >
          <span role="rowheader" className="col-span-3 px-3 pt-4 text-center text-[15px] font-semibold text-ink sm:col-span-1 sm:py-5 sm:pr-4 sm:pl-1 sm:text-left sm:text-[17px]">
            {r.row}
            {r.note && <span className="mt-1 block text-[13px] leading-snug font-normal text-ink-3">{r.note}</span>}
          </span>
          {r.cells.map((c, i) => (
            <span key={i} role="cell" className="px-2 py-4 sm:py-5">
              <Mark v={c} us={i === 0} />
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  );
}
