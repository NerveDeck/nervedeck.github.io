// The sandbox's stand-in for NerveDeck's Rust backend: the Tauri commands the overlay and deck
// windows call, answered from the sample profiles instead of the user's config.
import { ICONS } from "./icons.generated.js";
import { CATALOG } from "./plugins.generated.js";
import { INITIAL_STATES, deckProfiles, overlayProfiles } from "./profiles.js";
import { emit } from "./tauri/event.js";

const params = new URLSearchParams(location.search);

export const sandbox = {
  os: params.get("os") || "macos",
  theme: params.get("theme") || "nervedeck-dark",
  preset: params.get("preset") || null,
  profiles: overlayProfiles(params.get("os") || "macos"),
  states: structuredClone(INITIAL_STATES),
  decks: Object.fromEntries(deckProfiles().map((p) => [p.id, p])),
  /** Called after an action runs: ({ item, value, state }) */
  onExecute: () => {},
  onClose: () => {},
  onReady: () => {},
};

export function setOs(os) {
  sandbox.os = os;
  sandbox.profiles = overlayProfiles(os);
}

/** Back to the sample's starting state (every toggle off, sliders where they began). */
export function resetStates() {
  const before = sandbox.states;
  sandbox.states = structuredClone(INITIAL_STATES);
  for (const id of new Set([...Object.keys(before), ...Object.keys(sandbox.states)])) {
    const state = sandbox.states[id]?.state ?? findItem(id)?.kind?.default_state ?? null;
    emit("slice-state", { instance_id: id, state });
  }
}

/** Find a profile item by id, depth first. */
export function findItem(itemId, items = Object.values(sandbox.profiles).flatMap((p) => p.items)) {
  for (const it of items) {
    if (it.id === itemId) return it;
    const inner = it.kind?.items && findItem(itemId, it.kind.items);
    if (inner) return inner;
  }
  return null;
}

/** Flip a toggle, or set a slider/state, and push it to every window like the plugin host does. */
export function setState(instanceId, state) {
  sandbox.states[instanceId] = { ...(sandbox.states[instanceId] ?? {}), state };
  emit("slice-state", { instance_id: instanceId, ...sandbox.states[instanceId] });
}

export function runItem(item, value = null, childId = null) {
  const kind = item.kind ?? {};
  let state = null;
  // A workflow runs its actions in order: here, the states they leave behind.
  if (kind.type === "multi") for (const [id, st] of kind.sets ?? []) setState(id, st);
  // One entry of a dynamic ring: report it by its own name.
  const child = childId != null ? kind.sample?.find((c) => c.id === childId) : null;
  if (child) return sandbox.onExecute({ item: { ...item, label: child.label }, value, state, view: { label: child.label, icon: child.icon } });
  if (kind.type === "toggle") {
    const cur = sandbox.states[item.id]?.state ?? kind.default_state;
    const i = kind.states.findIndex((s) => s.value === cur);
    state = kind.states[(i + 1) % kind.states.length].value;
    setState(item.id, state);
  } else if (kind.type === "slider" && value != null) {
    state = value;
    setState(item.id, value);
  }
  sandbox.onExecute({ item, value, state, view: viewOf(item) });
}

/** The label and icon an item shows right now. */
export function viewOf(item) {
  const kind = item.kind ?? {};
  if (kind.type !== "toggle") return { label: item.label, icon: item.icon };
  const cur = sandbox.states[item.id]?.state ?? kind.default_state;
  const st = kind.states.find((s) => s.value === cur) ?? kind.states[0];
  return { label: st.label, icon: st.icon, state: cur };
}

// ── Icons ──
const INK = { light: "#1d1d1f", dark: "#f5f5f7" };
const svgUri = (svg) => `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;

/**
 * Any other Lucide name (a registry profile's icons): the app's own Lucide set, served by the
 * site at /lucide/<name>.svg (copied from the app's lucide-static by scripts/build-sandbox.mjs).
 */
const fetched = new Map();
export async function lucideFile(name) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) return null;
  if (!fetched.has(name)) fetched.set(name, fetch(`/lucide/${name}.svg`).then((r) => (r.ok ? r.text() : null)).then((t) => t && t.replace(/<!--[\s\S]*?-->/g, "").trim()).catch(() => null));
  return fetched.get(name);
}

async function resolveIcon(ref, theme) {
  if (ref.startsWith("data:image/")) return ref;
  let icon = ICONS[ref];
  if (!icon) {
    const svg = await lucideFile(ref);
    if (!svg) return null;
    icon = { kind: "lucide", svg };
  }
  if (icon.kind === "lucide") {
    if (theme === "inline") return icon.svg;
    return svgUri(icon.svg.replaceAll("currentColor", INK[theme === "dark" ? "dark" : "light"]));
  }
  return svgUri(icon.svg);
}

// ── Commands ──
const settings = () => ({
  // The config window skips its first run and tour.
  first_run_done: true,
  onboarding_done: true,
  terms_accepted: "sandbox",
  overlay: {
    theme: sandbox.theme,
    themePresets: sandbox.preset ? { [sandbox.theme]: sandbox.preset } : {},
    showKeyHints: false,
    numberKeys: false,
  },
});

export async function handle(cmd, args) {
  switch (cmd) {
    case "get_settings":
      return JSON.stringify(settings());
    case "get_overlay_profile":
      return structuredClone(sandbox.profiles[args.id] ?? sandbox.profiles.desktop);
    case "get_states":
      return JSON.stringify(sandbox.states);
    case "get_icons_for_refs":
      return JSON.stringify(Object.fromEntries((await Promise.all(args.refs.map(async (r) => [r, await resolveIcon(r, args.theme)]))).filter(([, v]) => v)));
    case "execute_overlay_item": {
      const item = findItem(args.itemId);
      if (item) runItem(item, args.value, args.childId ?? null);
      return null;
    }
    case "overlay_close":
      sandbox.onClose();
      return null;
    case "overlay_ready":
      sandbox.onReady();
      return null;
    // ── the config window (deck editor) ──
    case "get_terms_status":
      return { terms_ok: true };
    case "get_plugins":
      return JSON.stringify(CATALOG);
    case "load_notifications":
      return "[]";
    case "get_overlay_index": {
      const list = Object.values(sandbox.profiles);
      return { default_profile: "desktop", profiles: list.map(({ items, ...meta }) => meta) };
    }
    case "get_deck_index": {
      const list = Object.values(sandbox.decks);
      return { default_profile: list[0].id, profiles: list.map(({ slices, ...meta }) => meta) };
    }
    case "get_deck_profile":
      return structuredClone(sandbox.decks[args.id] ?? Object.values(sandbox.decks)[0]);
    case "save_deck_profile":
      sandbox.decks[args.profile.id] = structuredClone(args.profile);
      return null;
    case "get_plugin_statuses":
    case "list_plugins":
      return "[]";
    case "get_dynamic_wheel":
      return { slices: structuredClone(findItem(args.instanceId)?.kind?.sample ?? []) };
    default:
      return null;
  }
}
