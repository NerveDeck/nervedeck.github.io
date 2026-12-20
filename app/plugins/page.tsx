import type { Metadata } from "next";
import { PluginBrowser, type PluginCard } from "@/components/plugins/plugin-browser";
import { listPlugins, OSES } from "@/lib/registry";
import { links } from "@/lib/site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Plugins",
  description: "Free plugins that connect NerveDeck to Discord, OBS, Spotify, VS Code, Home Assistant, Ableton and more.",
};

export default async function PluginsPage() {
  let plugins: PluginCard[] = [];
  let failed = false;
  try {
    plugins = (await listPlugins()).map((p) => ({
      id: p.id,
      name: p.name,
      summary: p.summary,
      description: p.description,
      tags: p.tags,
      iconUrl: p.iconUrl,
      featured: p.featured,
      firstParty: p.firstParty,
      companions: p.companions,
      platforms: OSES.filter((o) => p.latest.platforms[o]),
      version: p.latest.version,
    }));
  } catch (err) {
    console.error("plugin catalog query failed", err);
    failed = true;
  }

  return (
    <div className="bg-bg">
      <section className="mx-auto max-w-[980px] px-5 pt-24 pb-10 text-center">
        <p className="t-eyebrow">Plugins</p>
        <h1 className="t-hero mt-2">Every app, its own way in.</h1>
        <p className="t-lead mx-auto mt-5 max-w-[660px]">
          {plugins.length > 0 ? `${plugins.length} plugins, all free. ` : "All free. "}
          Each one talks to its app the way the app wants to be talked to: its local API, its socket, its own extension. Download one and install it from the Plugins page in NerveDeck.
        </p>
      </section>

      <section className="mx-auto max-w-[1080px] px-5 pb-28">
        {failed || plugins.length === 0 ? (
          <p className="tile-alt p-8 text-center text-ink-2">
            {failed ? "The plugin list couldn't be loaded. Try again in a minute." : "No plugins are listed yet."}
          </p>
        ) : (
          <PluginBrowser plugins={plugins} />
        )}

        <div className="mt-24 text-center">
          <h2 className="t-title">Missing an app?</h2>
          <p className="mx-auto mt-3 max-w-[560px] text-ink-2">
            Write your own plugin in Rust with the open-source SDK. It ships an agent skill, so your coding agent can write one from a single prompt.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-6">
            <a href={links.sdk} target="_blank" rel="noopener" className="link text-[17px]">Rust SDK <span aria-hidden>›</span></a>
            <a href={links.plugins} target="_blank" rel="noopener" className="link text-[17px]">Plugin source <span aria-hidden>›</span></a>
          </div>
        </div>
      </section>
    </div>
  );
}
