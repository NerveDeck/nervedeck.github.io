import type { Metadata } from "next";

export const metadata: Metadata = { title: "Credits" };

const CREDITS: { what: string; who: string; license: string; href: string }[] = [
  { what: "Playground wallpaper (“Abstract gradient of colors creating a blurry effect”)", who: "Alexander X.", license: "Unsplash License, cropped", href: "https://unsplash.com/photos/abstract-gradient-of-colors-creating-a-blurry-effect-6-8CPiijfUA" },
  { what: "The overlay's menu engine (adapted)", who: "Simon Schneegans, Kando", license: "MIT", href: "https://github.com/kando-menu/kando" },
  { what: "Icons", who: "Lucide", license: "ISC", href: "https://lucide.dev" },
  { what: "Brand icons", who: "Simple Icons", license: "CC0-1.0", href: "https://simpleicons.org" },
  { what: "Animation", who: "Motion", license: "MIT", href: "https://motion.dev" },
];

export default function CreditsPage() {
  return (
    <div className="mx-auto max-w-[820px] px-5 pt-24 pb-32">
      <h1 className="t-headline">Credits.</h1>
      <p className="t-lead mt-5">The work of others this site and NerveDeck are built on. Thank you.</p>
      <ul className="mt-12 border-t border-line">
        {CREDITS.map((c) => (
          <li key={c.what} className="flex flex-col gap-1 border-b border-line py-5 sm:flex-row sm:items-baseline sm:gap-6">
            <p className="flex-1 text-[17px] font-semibold">{c.what}</p>
            <p className="text-[15px] text-ink-2">
              <a href={c.href} target="_blank" rel="noopener" className="text-link hover:underline">{c.who}</a> · {c.license}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-[13px] text-ink-3">
        Apple, iPhone, iPad and MacBook are trademarks of Apple Inc. NerveDeck isn&apos;t affiliated with or
        endorsed by Apple, Samsung, Google, Microsoft or the makers of the apps
        shown.
      </p>
    </div>
  );
}
