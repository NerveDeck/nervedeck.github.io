import Link from "next/link";
import { links } from "@/lib/site";
import { Logo } from "./logo";

const COLUMNS = [
  { title: "Product", items: [["/#overlay", "The overlay"], ["/#remote", "Deck and phone"], ["/themes", "Themes"], ["/plugins", "Plugins"]] },
  { title: "Build", items: [[links.app, "Source code"], [links.sdk, "Rust SDK"], [links.plugins, "Plugin source"], [links.themes, "Theme source"]] },
  { title: "Help", items: [["/#faq", "FAQ"], [links.issues, "Report a problem"], ["/credits", "Credits"], ["https://ko-fi.com/codewrath", "Buy me a coffee"], ["https://github.com/sponsors/HarshalKudale", "Sponsor"]] },
  { title: "Legal", items: [["/legal/terms", "License"], ["/legal/privacy", "Privacy"]] },
] as const;

const external = (h: string) => /^(https?:|mailto:)/.test(h);

export function Footer() {
  return (
    <footer className="border-t border-line-soft bg-bg-alt text-[12px] text-ink-2">
      <div className="mx-auto max-w-[1080px] px-5 pt-10 pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
          <p className="flex items-center gap-2 text-[14px] font-semibold text-ink">
            <Logo size={20} /> NerveDeck
          </p>
        </div>
        <div className="flex flex-wrap gap-x-16 gap-y-8 pt-8">
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <p className="font-semibold text-ink">{c.title}</p>
              <ul className="mt-2.5 space-y-2">
                {c.items.map(([href, label]) => (
                  <li key={label}>
                    {external(href) ? (
                      <a href={href} className="hover:text-ink hover:underline" target={href.startsWith("http") ? "_blank" : undefined} rel="noopener">
                        {label}
                      </a>
                    ) : (
                      <Link href={href} className="hover:text-ink hover:underline">{label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 border-t border-line pt-5">
          © {new Date().getFullYear()} The NerveDeck authors. Free software under the GNU AGPL 3.0. NerveDeck isn&apos;t affiliated with Apple, Microsoft, Discord or the other apps shown; their names and logos belong to them.
        </p>
      </div>
    </footer>
  );
}
