"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { useVisitorOS } from "@/components/site/platform";
import { CATEGORIES, OS_NAME, OSES, categoriesOf, type PluginEntry } from "@/lib/registry";
import type { OS } from "@/lib/site";

export type PluginCard = Pick<PluginEntry, "id" | "name" | "summary" | "description" | "tags" | "iconUrl" | "featured" | "firstParty" | "companions"> & {
  platforms: OS[];
  version: string;
};

/** The gallery: search, a category row and an OS filter over every plugin in the catalog. */
export function PluginBrowser({ plugins }: { plugins: PluginCard[] }) {
  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim().toLowerCase());
  const [category, setCategory] = useState<string | null>(null);
  const [os, setOs] = useState<OS | "all">("all");
  const visitorOS = useVisitorOS();

  // A link from elsewhere can open a category (`/plugins?c=streaming`) or a search (`?q=obs`).
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const c = p.get("c");
    if (c && CATEGORIES.some((x) => x.id === c)) setCategory(c);
    const s = p.get("q");
    if (s) setQuery(s);
  }, []);
  useEffect(() => {
    const url = new URL(location.href);
    if (category) url.searchParams.set("c", category);
    else url.searchParams.delete("c");
    if (q) url.searchParams.set("q", q);
    else url.searchParams.delete("q");
    history.replaceState(null, "", url);
  }, [category, q]);

  const cats = useMemo(() => new Map(plugins.map((p) => [p.id, categoriesOf(p)])), [plugins]);
  const counts = useMemo(() => {
    const n = new Map<string, number>();
    for (const ids of cats.values()) for (const c of ids) n.set(c, (n.get(c) ?? 0) + 1);
    return n;
  }, [cats]);

  const shown = plugins.filter((p) => {
    if (category && !cats.get(p.id)!.includes(category)) return false;
    if (os !== "all" && !p.platforms.includes(os)) return false;
    if (!q) return true;
    return [p.name, p.summary, p.description, ...p.tags].some((s) => s.toLowerCase().includes(q));
  });
  const filtering = Boolean(q || category || os !== "all");
  const featured = filtering ? [] : plugins.filter((p) => p.featured);

  return (
    <div>
      <div className="sticky top-[52px] z-20 -mx-5 bg-bg/85 px-5 py-3 backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-3">
          <label className="relative flex h-10 min-w-0 flex-1 items-center rounded-full bg-fill px-4 focus-within:ring-2 focus-within:ring-blue sm:max-w-[360px]">
            <Search className="size-4 shrink-0 text-ink-3" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${plugins.length} plugins`}
              aria-label="Search plugins"
              className="min-w-0 flex-1 bg-transparent px-2.5 text-[15px] outline-none placeholder:text-ink-3 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="grid size-6 place-items-center rounded-full text-ink-3 hover:bg-fill-2">
                <X className="size-3.5" />
              </button>
            )}
          </label>
          <div className="segmented" role="group" aria-label="Platform">
            {(["all", ...OSES] as const).map((o) => (
              <button key={o} type="button" aria-pressed={os === o} onClick={() => setOs(o)} className={os === o ? "!bg-[var(--thumb)] shadow-[0_1px_3px_rgba(0,0,0,.2)]" : ""}>
                {o === "all" ? "All" : OS_NAME[o]}
                {o === visitorOS && <span className="sr-only"> (yours)</span>}
              </button>
            ))}
          </div>
        </div>
        <div className="snap-row mt-3 gap-2" role="group" aria-label="Category">
          <Chip on={!category} onClick={() => setCategory(null)}>All</Chip>
          {CATEGORIES.filter((c) => counts.get(c.id)).map((c) => (
            <Chip key={c.id} on={category === c.id} onClick={() => setCategory(category === c.id ? null : c.id)}>
              {c.label} <span className="text-ink-3">{counts.get(c.id)}</span>
            </Chip>
          ))}
        </div>
      </div>

      {featured.length > 0 && (
        <section className="mt-8">
          <h2 className="text-[21px] font-semibold tracking-tight">Featured</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <li key={p.id}>
                <Link href={`/plugins/${p.id}`} className="group flex h-full flex-col rounded-[24px] bg-bg-alt p-5 transition-transform duration-300 hover:-translate-y-0.5">
                  <Icon p={p} size="size-14" />
                  <h3 className="mt-4 text-[17px] font-semibold tracking-tight">{p.name}</h3>
                  <p className="mt-1 line-clamp-3 text-[14px] text-ink-2">{p.summary}</p>
                  <Platforms os={p.platforms} className="mt-auto pt-4" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10">
        <h2 className="text-[21px] font-semibold tracking-tight">
          {filtering ? `${shown.length} ${shown.length === 1 ? "plugin" : "plugins"}` : "All plugins"}
        </h2>
        {shown.length === 0 ? (
          <div className="tile-alt mt-4 p-10 text-center text-ink-2">
            <p>Nothing matches{q ? ` “${query.trim()}”` : ""}.</p>
            <button
              type="button"
              className="link mt-2"
              onClick={() => {
                setQuery("");
                setCategory(null);
                setOs("all");
              }}
            >
              Clear the filters
            </button>
          </div>
        ) : (
          <ul className="mt-2 grid gap-x-8 sm:grid-cols-2">
            {shown.map((p) => (
              <li key={p.id} className="border-b border-line-soft">
                <Link href={`/plugins/${p.id}`} className="group flex items-center gap-4 py-4">
                  <Icon p={p} size="size-12" />
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[16px] font-semibold tracking-tight group-hover:text-link">{p.name}</h3>
                    <p className="line-clamp-2 text-[14px] leading-snug text-ink-2">{p.summary || p.description}</p>
                    <Platforms os={p.platforms} className="mt-1" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className="h-8 shrink-0 rounded-full px-3.5 text-[13px] font-medium whitespace-nowrap transition-colors aria-pressed:bg-ink aria-pressed:text-bg aria-[pressed=false]:bg-fill aria-[pressed=false]:hover:bg-fill-2"
    >
      {children}
    </button>
  );
}

export function Icon({ p, size }: { p: Pick<PluginCard, "iconUrl" | "name">; size: string }) {
  return (
    <div className={`${size} grid shrink-0 place-items-center overflow-hidden rounded-[22%] bg-surface text-[20px] font-semibold shadow-[0_0_0_.5px_var(--hairline)]`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {p.iconUrl ? <img src={p.iconUrl} alt="" loading="lazy" className="size-full object-cover" /> : p.name[0]}
    </div>
  );
}

export function Platforms({ os, className = "" }: { os: OS[]; className?: string }) {
  return (
    <p className={`text-[12px] text-ink-3 ${className}`}>
      {os.length === 3 ? "macOS · Windows · Linux" : os.map((o) => OS_NAME[o]).join(" · ")}
    </p>
  );
}
