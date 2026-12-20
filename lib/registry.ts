// The app site's catalog (nervedeck-registry): plugins and themes.
// Everything is cached for 10 minutes; a catalog push shows up here within that.
import { APP_SITE_URL, type OS } from "@/lib/site";

export const OSES: OS[] = ["macos", "windows", "linux"];

export type PluginBundle = { url: string; sha256: string | null; size: number | null };

export type PluginLatest = {
  version: string;
  released: string;
  readmeUrl: string | null;
  /** One package holds every platform, so these usually point at the same file. */
  platforms: Partial<Record<OS, PluginBundle>>;
};

/** What a plugin needs running inside another app. */
export type Companion = { name: string; url: string };

export type PluginEntry = {
  id: string;
  uuid: string;
  name: string;
  summary: string;
  description: string;
  author: string | null;
  tags: string[];
  iconUrl: string | null;
  firstParty: boolean;
  featured: boolean;
  repository: string | null;
  companions: Companion[];
  latest: PluginLatest;
  detail: string;
};

export type PluginAction = { type: string; label: string; icon: string | null; platforms: OS[] };

export type PluginDetail = {
  id: string;
  name: string;
  repository: string | null;
  latest: PluginLatest;
  changelog: string | null;
  versions: { version: string; tag: string; released: string }[];
  actions: Record<string, PluginAction>;
  companions: Companion[];
};

export type ThemeRelease = { id: string; name: string; author: string; version: string; zipUrl: string; sha256: string; preview: string };

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${APP_SITE_URL}${path}`, { next: { revalidate: 600 } });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return (await res.json()) as T;
}

export const listPlugins = async () => (await get<{ plugins: PluginEntry[] }>("/plugins/index.json")).plugins;

/** Null when the catalog doesn't list it (or never did). */
export async function getPlugin(id: string): Promise<PluginDetail | null> {
  if (!/^[a-z0-9-]+$/.test(id)) return null;
  try {
    return await get<PluginDetail>(`/plugins/${id}.json`);
  } catch {
    return null;
  }
}

/** The plugin's readme. */
export async function getReadme(latest: PluginLatest): Promise<string | null> {
  const url = latest.readmeUrl;
  if (!url || !url.startsWith(APP_SITE_URL)) return null;
  try {
    const res = await fetch(url, { next: { revalidate: 600 } });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

export const OS_NAME: Record<OS, string> = { macos: "macOS", windows: "Windows", linux: "Linux" };

/** Action types as the app's palette names them. */
export const ACTION_TYPE: Record<string, string> = {
  key: "Key",
  dial: "Dial",
  "key-dial": "Key and dial",
};

/**
 * The gallery's categories. Plugins tag themselves freely; these group the tags into a short list
 * (a plugin can be in more than one). Tags not listed here still match the search.
 */
export const CATEGORIES: { id: string; label: string; tags: string[] }[] = [
  { id: "streaming", label: "Streaming", tags: ["Streaming", "Broadcast", "VTubing"] },
  { id: "audio", label: "Music & audio", tags: ["Music", "Audio", "Voice", "Playback", "Media"] },
  { id: "lights", label: "Lights & home", tags: ["Lighting", "Smart home", "RGB"] },
  { id: "dev", label: "Developer", tags: ["Developer tools", "Developer", "IDE", "Editor", "AI"] },
  { id: "creative", label: "Creative", tags: ["Creative", "3D", "Photo", "Presentations"] },
  { id: "productivity", label: "Productivity", tags: ["Productivity", "Automation", "Files", "Text", "Launcher", "Utilities", "Browser"] },
  { id: "gaming", label: "Gaming", tags: ["Gaming"] },
  { id: "system", label: "System", tags: ["System", "Windows", "macOS", "Linux", "Monitoring", "Network", "Accessibility"] },
  { id: "info", label: "Info", tags: ["Information", "Weather", "Time", "Finance"] },
  { id: "chat", label: "Communication", tags: ["Communication"] },
];

export const categoriesOf = (p: Pick<PluginEntry, "tags">) => CATEGORIES.filter((c) => c.tags.some((t) => p.tags.includes(t))).map((c) => c.id);

export function formatSize(bytes: number | null) {
  if (!bytes) return null;
  return bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1e3))} KB`;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}

// ── Themes (nervedeck-themes releases, listed by the catalog's /themes/registry.json) ──
// Nothing of a theme is kept in the site: the list, each theme's files (from its release zip) and
// its phone look (its phone.json and art) are read from the catalog when a page needs them.

export type ThemeEntry = ThemeRelease & { phone?: { url: string; sha256: string } };
export const listThemeEntries = async () => (await get<{ themes: ThemeEntry[] }>("/themes/registry.json")).themes;

const ZIPS = new Map<string, Promise<Record<string, Uint8Array>>>();
/** A theme's files, from its release zip (cached by the zip's URL, which names the release). */
export async function themeFiles(id: string): Promise<Record<string, Uint8Array> | null> {
  if (!/^[a-z0-9-]+$/.test(id)) return null;
  const t = (await listThemeEntries()).find((x) => x.id === id);
  if (!t) return null;
  if (!ZIPS.has(t.zipUrl)) {
    ZIPS.set(
      t.zipUrl,
      (async () => {
        const res = await fetch(t.zipUrl, { next: { revalidate: 3600 } });
        if (!res.ok) throw new Error(`${t.zipUrl}: HTTP ${res.status}`);
        const { unzipSync } = await import("fflate");
        return unzipSync(new Uint8Array(await res.arrayBuffer()));
      })().catch((e) => {
        ZIPS.delete(t.zipUrl);
        throw e;
      }),
    );
  }
  return ZIPS.get(t.zipUrl)!;
}

/** What a gallery shows of a theme: its theme.json's name, description and presets. */
export type ThemeInfo = { id: string; name: string; description: string; presets: string[]; background: string; builtin: boolean; preview: string | null; version: string | null; author: string | null; zipUrl: string | null };

/** The two built-ins ship inside the app (NerveDeck/app/public/overlay-themes), not the registry. */
export const BUILTIN_THEMES: ThemeInfo[] = [
  { id: "nervedeck-dark", name: "Midnight", description: "Pure black for OLED screens, with hairline outlines and one accent colour.", presets: ["Ice", "Amber", "Rose", "Violet", "Mono"], background: "radial-gradient(circle at 30% 25%, #3a4150, #11141a 70%)", builtin: true, preview: "/overlay-themes/nervedeck-dark/preview.gif", version: null, author: "NerveDeck", zipUrl: null },
  // The app's own text names an OS; the site's copy doesn't.
  { id: "nervedeck-light", name: "Daylight", description: "A light overlay in the style of native menus, highlighted in your system accent colour.", presets: [], background: "linear-gradient(135deg, #c9d6e8, #e9dfd3 60%, #d8c7d9)", builtin: true, preview: "/overlay-themes/nervedeck-light/preview.gif", version: null, author: "NerveDeck", zipUrl: null },
];

/** Every theme the catalog lists, with its theme.json read from its release. Built-ins first. */
export async function listThemes(): Promise<ThemeInfo[]> {
  const entries = await listThemeEntries();
  const decoder = new TextDecoder();
  const read = await Promise.all(
    entries.map(async (t): Promise<ThemeInfo | null> => {
      try {
        const files = await themeFiles(t.id);
        const raw = files?.["theme.json"];
        if (!raw) return null;
        const j = JSON.parse(decoder.decode(raw));
        const presets = Object.keys(files!).filter((f) => /^presets\/[^/]+\.json$/.test(f)).map((f) => f.slice(8, -5));
        return {
          id: t.id,
          name: j.name ?? t.name,
          description: j.description ?? "",
          presets: j.presets ?? presets,
          background: j.previewBackground ?? "radial-gradient(circle at 30% 20%, #6b7280, #374151)",
          builtin: false,
          preview: t.preview ?? null,
          version: t.version,
          author: t.author,
          zipUrl: t.zipUrl,
        };
      } catch (err) {
        console.error(`theme ${t.id} could not be read`, err);
        return null;
      }
    }),
  );
  return [...BUILTIN_THEMES, ...read.filter((x): x is ThemeInfo => x !== null)];
}

/** A theme's phone look (its phone.json, the format the phone app reads), art pointed at its release. */
export type PhoneSpec = Record<string, unknown> & { name?: string; background?: Record<string, unknown> & { image?: string } };
export async function listPhoneThemes(): Promise<Record<string, PhoneSpec>> {
  const entries = await listThemeEntries();
  const out: Record<string, PhoneSpec> = {};
  await Promise.all(
    entries.map(async (t) => {
      if (!t.phone) return;
      try {
        const res = await fetch(t.phone.url, { next: { revalidate: 3600 } });
        if (!res.ok) return;
        const spec = (await res.json()) as PhoneSpec;
        // The release names each image `<id>.<file>` beside the phone.json.
        const release = t.phone.url.slice(0, t.phone.url.lastIndexOf("/") + 1);
        if (spec.background?.image) spec.background = { ...spec.background, image: `${release}${t.id}.${spec.background.image}` };
        delete spec.presets;
        out[t.id] = { ...spec, name: t.name };
      } catch (err) {
        console.error(`phone look of ${t.id} could not be read`, err);
      }
    }),
  );
  return out;
}
