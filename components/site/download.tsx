"use client";

import { useState } from "react";
import { platformFor } from "@/lib/content";
import { downloads, links, SITE_URL } from "@/lib/site";
import { useVisitor } from "./platform";

/**
 * The way in for whoever is visiting. A desktop gets its own download ("Coming soon" until that
 * build is out); a phone or tablet can't run the app, so it sends the link on to a computer
 * (the share sheet, or the clipboard where there is none). Never names another platform.
 */
export function DownloadButton({ className = "", small = false }: { className?: string; small?: boolean }) {
  const v = useVisitor();
  const [copied, setCopied] = useState(false);
  const cls = `btn ${small ? "btn-sm" : ""} ${className}`;

  if (v === "all") {
    const send = async () => {
      const url = `${SITE_URL}/#download`;
      try {
        if (navigator.share) return await navigator.share({ title: "NerveDeck", text: "NerveDeck for my computer", url });
      } catch {
        return;
      }
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      } catch {}
    };
    return (
      <button type="button" onClick={send} className={`${cls} btn-primary`}>
        {copied ? "Link copied" : small ? "Get it" : "Send the link to your computer"}
      </button>
    );
  }

  const href = downloads[v];
  if (!href)
    return (
      <span className={cls} aria-disabled="true">
        Coming soon
      </span>
    );
  return (
    <a href={href} className={`${cls} btn-primary`}>
      {v === "windows" ? "Get it from the Store" : "Install"}
    </a>
  );
}

/** What the visitor's own system needs, under a download button. Linux also gets every package. */
export function Requires({ className = "", tone = "text-ink-3" }: { className?: string; tone?: string }) {
  const v = useVisitor();
  return (
    <p className={`text-[14px] ${tone} ${className}`}>
      {platformFor(v).requires}
      {(v === "linux" || v === "macos") && (
        <>
          {" · "}
          <a href={links.releases} className="link">All release files</a>
        </>
      )}
    </p>
  );
}
