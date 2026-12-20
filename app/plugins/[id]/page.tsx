import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Puzzle, ShieldCheck } from "lucide-react";
import { Icon } from "@/components/plugins/plugin-browser";
import { ActionIcon, PluginDownloads } from "@/components/plugins/plugin-parts";
import { readme } from "@/lib/readme";
import {
  ACTION_TYPE,
  OS_NAME,
  OSES,
  formatDate,
  getPlugin,
  getReadme,
  listPlugins,
  type PluginEntry,
} from "@/lib/registry";

export const dynamic = "force-static";
export const dynamicParams = false;

/** One page per plugin in the registry, written when the site is built. */
export async function generateStaticParams() {
  return (await listPlugins()).map((p) => ({ id: p.id }));
}

type Props = { params: Promise<{ id: string }> };

async function entry(id: string): Promise<PluginEntry | null> {
  try {
    return (await listPlugins()).find((p) => p.id === id) ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await entry((await params).id);
  if (!p) return { title: "Plugin" };
  return { title: `${p.name} plugin`, description: `${p.summary} A free NerveDeck plugin for ${OSES.filter((o) => p.latest.platforms[o]).map((o) => OS_NAME[o]).join(", ")}.` };
}

export default async function PluginPage({ params }: Props) {
  const { id } = await params;
  const [p, detail] = await Promise.all([entry(id), getPlugin(id)]);
  if (!p || !detail) notFound();
  const doc = await getReadme(detail.latest);
  const platforms = OSES.filter((o) => detail.latest.platforms[o]);
  const actions = Object.entries(detail.actions);
  const versions = detail.versions;

  return (
    <div className="bg-bg">
      <div className="mx-auto max-w-[980px] px-5 pt-8">
        <Link href="/plugins" className="link text-[14px]">
          <ChevronLeft className="size-4" aria-hidden /> All plugins
        </Link>
      </div>

      <header className="mx-auto flex max-w-[980px] flex-col gap-8 px-5 pt-10 pb-12 sm:flex-row sm:items-start">
        <Icon p={{ iconUrl: p.iconUrl, name: p.name }} size="size-24 sm:size-28" />
        <div className="min-w-0 flex-1">
          <h1 className="text-[clamp(34px,5vw,52px)] leading-[1.06] font-bold tracking-[-0.03em]">{p.name}</h1>
          <p className="t-lead mt-3 max-w-[620px]">{p.summary}</p>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-ink-3">
            {p.firstParty && (
              <span className="inline-flex items-center gap-1 text-ink-2">
                <ShieldCheck className="size-3.5" aria-hidden /> Made by NerveDeck
              </span>
            )}
            {!p.firstParty && p.author && <span>By {p.author}</span>}
            <span>Version {detail.latest.version}</span>
            <span>Updated {formatDate(detail.latest.released)}</span>
            <span>{platforms.map((o) => OS_NAME[o]).join(" · ")}</span>
            <span>Free</span>
          </p>
          <div className="mt-7">
            <PluginDownloads name={p.name} bundles={detail.latest.platforms} />
          </div>
          <p className="mt-4 max-w-[560px] text-[13px] text-ink-3">
            Download the <code>.ndplugin</code> file, then open NerveDeck, go to Plugins and install it.
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-[980px] gap-12 px-5 pb-28 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0">
          {detail.companions.length > 0 && (
            <div className="mb-10 space-y-3">
              {detail.companions.map((c) => (
                <Note key={c.url} icon={<Puzzle className="size-5" aria-hidden />} title={`Works with the ${c.name}`}>
                  <a href={c.url} target="_blank" rel="noopener" className="text-link hover:underline">Get it</a>
                </Note>
              ))}
            </div>
          )}

          <section>
            <h2 className="text-[24px] font-semibold tracking-tight">
              {actions.length} {actions.length === 1 ? "action" : "actions"}
            </h2>
            <p className="mt-1 text-[14px] text-ink-2">Put them on an overlay slice, a deck key or a dial.</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {actions.map(([key, a]) => {
                const only = a.platforms.length < platforms.length ? a.platforms : null;
                return (
                  <li key={key} className="flex items-center gap-3 rounded-2xl bg-bg-alt px-4 py-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-surface text-ink shadow-[0_0_0_.5px_var(--hairline)]">
                      <ActionIcon name={a.icon} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[15px] font-medium">{a.label}</p>
                      <p className="truncate text-[12px] text-ink-3">
                        {ACTION_TYPE[a.type] ?? a.type}
                        {only ? ` · ${only.map((o) => OS_NAME[o]).join(", ")} only` : ""}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          {doc && (
            <section className="readme mt-16">
              <h2 className="text-[24px] font-semibold tracking-tight">About</h2>
              <div dangerouslySetInnerHTML={{ __html: readme(doc) }} />
            </section>
          )}
        </div>

        <aside className="space-y-10 text-[14px] lg:sticky lg:top-20 lg:self-start">
          {detail.changelog && (
            <section>
              <h2 className="text-[17px] font-semibold tracking-tight">What&apos;s new in {detail.latest.version}</h2>
              <div className="readme readme-sm mt-2" dangerouslySetInnerHTML={{ __html: readme(detail.changelog, { dropTitle: false }) }} />
            </section>
          )}
          {p.tags.length > 0 && (
            <section>
              <h2 className="text-[17px] font-semibold tracking-tight">Tags</h2>
              <p className="mt-2 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <Link key={t} href={`/plugins?q=${encodeURIComponent(t)}`} className="rounded-full bg-fill px-2.5 py-1 text-[12px] text-ink-2 hover:bg-fill-2">
                    {t}
                  </Link>
                ))}
              </p>
            </section>
          )}
          {versions.length > 1 && (
            <section>
              <h2 className="text-[17px] font-semibold tracking-tight">Versions</h2>
              <ul className="mt-2 space-y-1 text-ink-2">
                {versions.slice(0, 6).map((v) => (
                  <li key={v.tag} className="flex justify-between gap-4">
                    <span>{v.version}</span>
                    <span className="text-ink-3">{formatDate(v.released)}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {(detail.repository ?? p.repository) && (
            <a href={(detail.repository ?? p.repository)!} target="_blank" rel="noopener" className="link">
              Source on GitHub <span aria-hidden>›</span>
            </a>
          )}
        </aside>
      </div>
    </div>
  );
}

function Note({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-2xl bg-bg-alt p-4">
      <span className="mt-0.5 text-ink-2">{icon}</span>
      <div className="text-[14px]">
        <p className="font-semibold">{title}</p>
        <p className="mt-0.5 text-ink-2">{children}</p>
      </div>
    </div>
  );
}
