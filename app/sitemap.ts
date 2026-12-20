import type { MetadataRoute } from "next";
import { listPlugins } from "@/lib/registry";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/plugins", "/themes", "/credits", "/legal/terms", "/legal/privacy"];
  let plugins: { id: string; released: string }[] = [];
  try {
    plugins = (await listPlugins()).map((p) => ({ id: p.id, released: p.latest.released }));
  } catch {
    // The catalog is down: list the fixed pages only.
  }
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...plugins.map((p) => ({ url: `${SITE_URL}/plugins/${p.id}`, lastModified: p.released })),
  ];
}
