"use client";

import { DynamicIcon, iconNames, type IconName } from "lucide-react/dynamic";
import { Download } from "lucide-react";
import { useVisitorOS, useHydrated } from "@/components/site/platform";
import { OS_NAME, OSES, formatSize, type PluginBundle } from "@/lib/registry";
import type { OS } from "@/lib/site";

const NAMES = new Set<string>(iconNames);

/** An action's Lucide icon by name; a dot when the name isn't Lucide's (a plugin's own file). */
export function ActionIcon({ name, className = "size-[18px]" }: { name: string | null; className?: string }) {
  if (!name || !NAMES.has(name)) return <span className="block size-1.5 rounded-full bg-ink-3" aria-hidden />;
  return <DynamicIcon name={name as IconName} className={className} strokeWidth={1.75} aria-hidden fallback={() => <span className={className} />} />;
}

/** An item icon as profiles store it: a Lucide name or a data: URI (a plugin's logo). */
export function Glyph({ icon, className = "size-5" }: { icon: string | null | undefined; className?: string }) {
  if (icon?.startsWith("data:image/")) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={icon} alt="" className={`${className} rounded-[22%] object-cover`} />;
  }
  if (!icon || !NAMES.has(icon)) return <span className={`${className} grid place-items-center`} aria-hidden><span className="block size-1.5 rounded-full bg-current opacity-50" /></span>;
  return <DynamicIcon name={icon as IconName} className={className} strokeWidth={1.75} aria-hidden fallback={() => <span className={className} />} />;
}

/** The visitor's OS first, as a primary button; the others as plain links under it. */
export function PluginDownloads({ name, bundles }: { name: string; bundles: Partial<Record<OS, PluginBundle>> }) {
  const visitor = useVisitorOS();
  const hydrated = useHydrated();
  const available = OSES.filter((o) => bundles[o]);
  const mine = hydrated && bundles[visitor] ? visitor : null;
  const others = available.filter((o) => o !== mine);
  return (
    <div>
      {mine ? (
        <a href={bundles[mine]!.url} className="btn btn-primary" download>
          <Download className="size-[18px]" aria-hidden /> Download for {OS_NAME[mine]}
        </a>
      ) : hydrated && !bundles[visitor] ? (
        <p className="text-[15px] text-ink-2">{name} isn&apos;t available for {OS_NAME[visitor]}.</p>
      ) : (
        <span className="btn btn-primary invisible" aria-hidden>Download</span>
      )}
      {others.length > 0 && (
        <p className="mt-3 text-[13px] text-ink-3">
          {mine ? "Also for " : "For "}
          {others.map((o, i) => (
            <span key={o}>
              {i > 0 && " · "}
              <a href={bundles[o]!.url} className="text-link hover:underline" download>
                {OS_NAME[o]}
              </a>
              {formatSize(bundles[o]!.size) && <span> ({formatSize(bundles[o]!.size)})</span>}
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
