"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { downloads } from "@/lib/site";
import { DownloadButton } from "./download";
import { Logo } from "./logo";
import { useVisitor } from "./platform";

const LINKS = [
  { href: "/#overlay", label: "Overlay" },
  { href: "/#remote", label: "Remote" },
  { href: "/themes", label: "Themes" },
  { href: "/plugins", label: "Plugins" },
  { href: "/#pricing", label: "Pricing" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const visitor = useVisitor();
  const hasDownload = visitor === "all" || Boolean(downloads[visitor]);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 8);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`glass sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? "shadow-[0_1px_0_var(--hairline)]" : ""}`}>
      <nav className="mx-auto flex h-13 max-w-[1080px] items-center gap-6 px-5 text-[13px]" style={{ height: 52 }}>
        <Link href="/" className="flex items-center gap-2 text-[15px] font-semibold tracking-tight" onClick={() => setOpen(false)}>
          <Logo /> NerveDeck
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-ink/80 transition-colors hover:text-ink">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-3">
          {/* Always one way forward in reach: the download. */}
          {hasDownload ? <DownloadButton small /> : <DownloadButton small className="max-sm:!hidden" />}
          <button
            type="button"
            className="grid size-9 place-items-center md:hidden"
            aria-label={open ? "Close menu" : "Menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-transform ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
              <span className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-transform ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
            </span>
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pt-2 pb-6">
              {LINKS.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 text-2xl font-semibold tracking-tight">
                  {l.label}
                </Link>
              ))}
              <DownloadButton className="mt-4 self-start" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
