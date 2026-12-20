"use client";

import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { useRef } from "react";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Ties the plugin orbit to the scroll: the rings open out of the overlay as the stage comes up the
 * page (inner first), and turn a little with every scroll after that. It only sets CSS variables
 * (--burst-a, --burst-b, --turn); the rings and tiles read them in integrations.tsx.
 */
export function OrbitStage({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: arrive } = useScroll({ target: ref, offset: ["start 0.95", "center 0.55"] });
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(arrive, (v) => ease(clamp(v / 0.7)));
  const b = useTransform(arrive, (v) => ease(clamp((v - 0.3) / 0.7)));
  const turn = useTransform(pass, (v) => `${(v - 0.5) * 70}deg`);
  return (
    <motion.div ref={ref} className={className} style={{ "--burst-a": a, "--burst-b": b, "--turn": turn } as MotionStyle}>
      {children}
    </motion.div>
  );
}
