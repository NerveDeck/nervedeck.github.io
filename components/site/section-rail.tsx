"use client";

// The homepage's sections as a vertical timeline on the right edge, on wide screens only: a dot a
// section, the line filled down to where the page is, the section's name beside its dot on hover
// (and beside the one you're in). A dot scrolls to its section on this page, never to another page.
import { useEffect, useState } from "react";

export type RailStop = { id: string; label: string };

export function SectionRail({ stops }: { stops: RailStop[] }) {
  const [active, setActive] = useState(0);
  /** How far through the active section the page is, 0…1, so the line fills smoothly. */
  const [through, setThrough] = useState(0);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      // A section is "in" once its top passes 40 % of the window.
      const line = innerHeight * 0.4;
      const tops = stops.map((s) => document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity);
      let i = 0;
      tops.forEach((t, k) => {
        if (t <= line) i = k;
      });
      const next = tops[i + 1] ?? tops[i] + innerHeight;
      setActive(i);
      setThrough(Math.min(1, Math.max(0, (line - tops[i]) / Math.max(1, next - tops[i]))));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [stops]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    // The sections' own scroll stages (the overlay film) let a jump like this pass straight through.
    scrollTo({ top: el.getBoundingClientRect().top + scrollY, behavior: "smooth" });
    history.replaceState(null, "", id === stops[0].id ? location.pathname : `#${id}`);
  };

  const n = stops.length;
  const fill = n > 1 ? (active + through) / (n - 1) : 0;
  return (
    <nav aria-label="Sections on this page" className="group/rail fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 xl:block">
      <ol className="glass relative flex flex-col gap-[14px] rounded-full px-[9px] py-[14px] shadow-[0_8px_30px_rgba(0,0,0,.18),0_0_0_.5px_var(--hairline)]">
        {/* The line through the dots, filled down to where the page is. */}
        <span aria-hidden className="absolute top-[19px] bottom-[19px] left-1/2 w-px -translate-x-1/2 bg-line" />
        <span aria-hidden className="absolute top-[19px] left-1/2 w-px -translate-x-1/2 bg-[var(--link)] transition-[height] duration-150" style={{ height: `calc((100% - 38px) * ${Math.min(1, fill)})` }} />
        {stops.map((s, i) => {
          const on = i === active;
          const past = i < active;
          return (
            <li key={s.id} className="relative flex">
              <button
                type="button"
                data-jump
                onClick={() => go(s.id)}
                aria-label={s.label}
                aria-current={on ? "true" : undefined}
                className="group/stop relative grid size-[12px] cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)]"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${on ? "size-[12px] bg-[var(--link)] shadow-[0_0_0_3px_color-mix(in_oklab,var(--link)_25%,transparent)]" : past ? "size-[7px] bg-[var(--link)]" : "size-[7px] bg-ink-3 group-hover/stop:bg-ink"}`}
                />
                {/* The name: always beside the active dot, beside any dot while the rail is hovered. */}
                <span
                  className={`pointer-events-none absolute top-1/2 right-[calc(100%+16px)] -translate-y-1/2 rounded-full px-2.5 py-1 text-[12px] font-medium whitespace-nowrap transition-all duration-200 ${
                    on
                      ? "glass text-ink opacity-100 shadow-[0_2px_10px_rgba(0,0,0,.15),0_0_0_.5px_var(--hairline)]"
                      : "glass text-ink-2 opacity-0 shadow-[0_2px_10px_rgba(0,0,0,.15),0_0_0_.5px_var(--hairline)] group-hover/rail:opacity-100 group-hover/stop:text-ink"
                  }`}
                >
                  {s.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
