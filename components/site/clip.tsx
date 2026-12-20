"use client";

import { useEffect, useRef } from "react";

/**
 * Silent footage of the real app. Plays while `active` and on screen, from the start each time it
 * becomes active; holds its poster otherwise, and for visitors who asked for reduced motion.
 */
export function Clip({
  src,
  poster,
  active = true,
  loop = true,
  eager = false,
  label,
  className = "",
  onEnded,
  videoRef,
}: {
  src: string;
  poster: string;
  active?: boolean;
  loop?: boolean;
  /** Fetch the file straight away, not when it first plays. */
  eager?: boolean;
  label: string;
  className?: string;
  onEnded?: () => void;
  videoRef?: React.RefObject<HTMLVideoElement | null>;
}) {
  const own = useRef<HTMLVideoElement>(null);
  const ref = videoRef ?? own;
  const visible = useRef(false);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sync = () => {
      if (activeRef.current && visible.current && !still) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      sync();
    }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, [ref]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (!active) return void v.pause();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      v.currentTime = 0;
    } catch {}
    if (visible.current) v.play().catch(() => {});
  }, [active, ref]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      playsInline
      loop={loop}
      preload={eager ? "auto" : "none"}
      aria-label={label}
      onEnded={onEnded}
      className={`size-full object-cover ${className}`}
    />
  );
}
