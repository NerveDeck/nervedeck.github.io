"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { DownloadButton } from "./download";

/**
 * The way in, always in reach: a small pill at the bottom of the screen once the hero has gone by.
 * It steps aside while a section with its own buttons (pricing, the closing) is on screen.
 */
export function StickyDownload() {
  const { scrollY } = useScroll();
  const [past, setPast] = useState(false);
  const [covered, setCovered] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setPast(y > innerHeight * 0.85));
  useEffect(() => {
    const els = ["pricing", "download"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const seen = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setCovered(seen.size > 0);
    }, { rootMargin: "0px 0px -20% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const show = past && !covered;
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 30, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 30, x: "-50%" }}
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
          className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] left-1/2 z-40 flex items-center gap-3 rounded-full bg-[#1d1d1f]/88 py-1.5 pr-1.5 pl-5 text-[#f5f5f7] shadow-[0_12px_40px_rgba(0,0,0,.35),0_0_0_.5px_rgba(255,255,255,.12)] backdrop-blur-xl"
        >
          <span className="text-[14px] font-semibold whitespace-nowrap">NerveDeck</span>
          <span className="text-[13px] whitespace-nowrap text-[#a1a1a6] max-[380px]:hidden">Free to download</span>
          <DownloadButton small />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
