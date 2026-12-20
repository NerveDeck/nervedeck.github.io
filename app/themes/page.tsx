import type { Metadata } from "next";
import { ThemeGallery, type ThemeCard } from "@/components/themes/theme-gallery";
import { BUILTIN_THEMES, listThemes } from "@/lib/registry";
import { links } from "@/lib/site";

// Static: built from the registry when the site is built (the Pages workflow rebuilds it daily).
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Overlay themes",
  description: "Free themes for the NerveDeck overlay, from machined aluminium to synthwave neon. Try each one live, then install it in a click.",
};

/** Built-ins first, then the newest look (engine 2) before the rest, as the app lists them. */
const ORDER = ["nervedeck-dark", "nervedeck-light", "void", "halo", "lucid", "pane", "lagoon", "frost", "aurora", "neon-grid", "paper", "bloom", "graphite", "ember", "analog", "phosphor", "studio", "contrast"];
const rank = (id: string) => (ORDER.includes(id) ? ORDER.indexOf(id) : ORDER.length);

export default async function ThemesPage() {
  // Every theme, its files and its version are read from the registry when the site is built.
  let cards: ThemeCard[] = BUILTIN_THEMES;
  try {
    cards = await listThemes();
  } catch (err) {
    console.error("theme catalog query failed", err);
  }
  cards = [...cards].sort((a, b) => rank(a.id) - rank(b.id));

  return (
    <div className="bg-bg">
      <section className="mx-auto max-w-[980px] px-5 pt-24 pb-12 text-center">
        <p className="t-eyebrow">Themes</p>
        <h1 className="t-hero mt-2">Dress the overlay.</h1>
        <p className="t-lead mx-auto mt-5 max-w-[640px]">
          {cards.length} themes, all free, most with colour presets. This is the real overlay running in your browser: pick a theme and try it.
        </p>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 pb-24">
        <ThemeGallery themes={cards} initial={cards[0].id} />
      </section>

      <section className="bg-bg-alt">
        <div className="mx-auto max-w-[820px] px-5 py-24 text-center">
          <h2 className="t-title">Make your own.</h2>
          <p className="mx-auto mt-4 max-w-[600px] text-ink-2">
            A theme is a folder with a <code className="font-mono text-[0.9em]">theme.json</code> and a stylesheet. Copy one of these, change the CSS, and load it from the themes folder. Painted themes go further: whole-menu art, slices cut from one image.
          </p>
          <a href={links.themes} target="_blank" rel="noopener" className="link mt-5 text-[17px]">
            Theme source and guide <span aria-hidden>›</span>
          </a>
        </div>
      </section>
    </div>
  );
}
