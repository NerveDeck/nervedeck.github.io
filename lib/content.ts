// Landing-page copy and data. Claims about other apps come from their own websites
// (November 2026); see plans/COMPETITIVE_ANALYSIS.md in the workspace.
import { type OS } from "@/lib/site";
import type { Visitor } from "@/components/site/platform";

/** What changes from one platform to the next. Everything else on the page is shared. */
export const PLATFORM: Record<
  OS,
  {
    name: string;
    /** The default trigger, as keycaps. */
    keys: string[];
    laptop: string;
    /** Phones offered for the deck section, the first one shown by default. */
    phones: ("iphone" | "android")[];
    native: { title: string; body: string }[];
    requires: string;
    install: string;
  }
> = {
  macos: {
    name: "macOS",
    keys: ["⌃", "⌥", "Space"],
    laptop: "MacBook",
    phones: ["iphone", "android"],
    native: [
      { title: "Windows and Spaces", body: "Tile, fill and send windows to the next display or Space through Accessibility, not shortcuts." },
      { title: "Audio that listens", body: "Switch output devices and set volume per app with CoreAudio." },
      { title: "Lock, screenshot, focus", body: "The real system calls: lock instantly, open Screenshot, toggle Do Not Disturb." },
      { title: "Your apps, by AppleScript", body: "Music, Keynote and Safari answer NerveDeck the way they answer Shortcuts." },
    ],
    requires: "macOS 11 or later · Apple silicon and Intel",
    install: "Updates itself in place.",
  },
  windows: {
    name: "Windows",
    keys: ["Ctrl", "Alt", "Space"],
    laptop: "Windows laptop",
    phones: ["android", "iphone"],
    native: [
      { title: "Snap without the keys", body: "Snap, maximize, pin on top and move windows between displays with the Win32 window API." },
      { title: "Volume for each app", body: "Turn the game up and voice chat down separately, through Windows' own audio sessions." },
      { title: "Clipboard and Snip", body: "A clipboard history ring, and the Snipping Tool one flick away." },
      { title: "Any app, any file", body: "Launch apps, folders and URLs, or bring a running app to the front." },
    ],
    requires: "Windows 10 and 11",
    install: "Installs and updates from the Microsoft Store.",
  },
  linux: {
    name: "Linux",
    keys: ["Ctrl", "Alt", "Space"],
    laptop: "Linux laptop",
    phones: ["android", "iphone"],
    native: [
      { title: "KDE and GNOME, Wayland too", body: "Tile windows and switch workspaces through KWin scripts and GNOME Shell, on Wayland or X11." },
      { title: "Media and audio over D-Bus", body: "MPRIS players, per-app volume and output switching, without a single keystroke." },
      { title: "Lock and screenshots", body: "logind locks the session; the desktop portal takes the screenshot." },
      { title: "Packages you know", body: "deb, rpm and Arch packages. Updates install through your package manager." },
    ],
    requires: "KDE Plasma 6 or GNOME 45+ · Wayland or X11",
    install: "One command installs the deb, rpm or Arch package from GitHub.",
  },
};

/**
 * What a visitor sees about their own system. Desktops get their OS's entry from PLATFORM; phones,
 * tablets and anything unknown ("all") get this one, which names no platform.
 */
export const ALL_PLATFORMS: Omit<(typeof PLATFORM)[OS], "laptop" | "phones" | "name"> = {
  keys: ["Ctrl", "Alt", "Space"],
  native: [
    { title: "Windows, the system's way", body: "Tile, snap and move windows between displays through each system's own window interface." },
    { title: "Audio for each app", body: "Switch outputs and set every app's volume through the system's own mixer." },
    { title: "Lock and screenshots", body: "The real system calls, not a key combination pressed for you." },
    { title: "Installs the usual way", body: "From each system's own store or packages, and it keeps itself up to date." },
  ],
  requires: "All platforms",
  install: "Download it on your computer.",
};
export const platformFor = (v: Visitor) => (v === "all" ? ALL_PLATFORMS : PLATFORM[v]);

/**
 * The plugins the homepage shows. Kinds of plugin only, never app names, until the launch set is
 * settled; then swap in the live plugins (name + Lucide icon). The full list is on /plugins;
 * `category` is the gallery's category (lib/registry.ts CATEGORIES) a tile opens there.
 */
export const SHOWCASE: { name: string; what: string; icon: string; category: string }[] = [
  { name: "Voice chat", what: "Mute, deafen, push to talk", icon: "mic", category: "chat" },
  { name: "Streaming", what: "Scenes, go live, record", icon: "video", category: "streaming" },
  { name: "Music", what: "Play, skip, like", icon: "music", category: "audio" },
  { name: "Lights", what: "Power, brightness, scenes", icon: "lightbulb", category: "lights" },
  { name: "Code", what: "Run, debug, any command", icon: "code", category: "dev" },
  { name: "Smart home", what: "Rooms, scenes, sensors", icon: "house", category: "lights" },
  { name: "Meetings", what: "Mute, camera, share", icon: "users", category: "chat" },
  { name: "Games", what: "Your library on a ring", icon: "gamepad-2", category: "gaming" },
  { name: "Presenting", what: "Next, previous, blank", icon: "presentation", category: "creative" },
  { name: "Audio", what: "Per-app volume, outputs", icon: "volume-2", category: "audio" },
  { name: "Weather", what: "Now and today", icon: "cloud-sun", category: "info" },
  { name: "Clocks", what: "Timers and time zones", icon: "timer", category: "info" },
  { name: "AI usage", what: "Your plan, live", icon: "sparkles", category: "dev" },
  { name: "Windows", what: "Snap, move, pin", icon: "app-window", category: "system" },
];

/** Apps with a first-party plugin. `icon` is a simple-icons slug or a plugin logo. */
export const INTEGRATIONS: { name: string; what: string; color: string; si?: string; logo?: string }[] = [
  { name: "Discord", what: "Mute, deafen, channels, soundboard", color: "#5865F2", si: "siDiscord" },
  { name: "OBS Studio", what: "Scenes, recording, streaming, replay", color: "#302E31", si: "siObsstudio" },
  { name: "Spotify", what: "Playback, likes, playlists", color: "#1ED760", si: "siSpotify" },
  { name: "VS Code", what: "Any command, tasks, debugging", color: "#0078D4", logo: "/integrations/vscode.svg" },
  { name: "Twitch", what: "Chat modes, ads, markers, clips", color: "#9146FF", si: "siTwitch" },
  { name: "Steam", what: "Your installed games on a ring", color: "#1B2838", si: "siSteam" },
  { name: "Philips Hue", what: "Lights, rooms, scenes", color: "#0065D3", si: "siPhilipshue" },
  { name: "Elgato", what: "Key Light power and brightness", color: "#101010", si: "siElgato" },
  { name: "Home Assistant", what: "Entities, scenes, sensors", color: "#18BCF2", si: "siHomeassistant" },
  { name: "Zoom", what: "Mute, video, share, reactions", color: "#0B5CFF", si: "siZoom" },
  { name: "YouTube", what: "Live viewers, Studio", color: "#FF0000", si: "siYoutube" },
  { name: "VLC", what: "Playback, seek, volume", color: "#FF8800", si: "siVlcmediaplayer" },
  { name: "IntelliJ IDEA", what: "Run, debug, any action", color: "#000000", si: "siIntellijidea" },
  { name: "Claude", what: "Your plan's usage, live", color: "#D97757", si: "siClaude" },
  { name: "Streamlabs", what: "Go live, record, scenes", color: "#80F5D2", si: "siStreamlabs" },
  { name: "Epic Games", what: "Launch your library", color: "#313131", si: "siEpicgames" },
];

/**
 * NerveDeck beside the two kinds of app it replaces, by kind, not by name. A cell is yes, no, or a
 * few words. The radial-menu column follows plans/COMPETITIVE_ANALYSIS.md; the deck column is
 * the common case for button-deck apps and hardware companions.
 */
export type Cell = boolean | string;
export const COMPARE_KINDS = ["NerveDeck", "Radial menu apps", "Button deck apps"] as const;
export const COMPARE: { row: string; note?: string; cells: [Cell, Cell, Cell] }[] = [
  { row: "An overlay that opens under your cursor", cells: [true, true, false] },
  { row: "A deck of buttons on your desktop", cells: [true, false, true] },
  { row: "Phone and tablet remote", cells: [true, false, "Often a paid extra"] },
  { row: "Works with no extra hardware", cells: [true, true, "Some"] },
  { row: "Talks to apps directly", note: "Not by pressing the app's shortcuts for you.", cells: [true, "Keystrokes", "With plugins"] },
  { row: "Buttons show live state", note: "Muted, On Air, Liked.", cells: [true, false, true] },
  { row: "Dials", note: "Per-app volume, brightness, gain: the mouse wheel in the overlay, or a hardware dial.", cells: ["Overlay and Stream Deck+", false, "Some"] },
  { row: "Follows the app you're in", cells: [true, true, true] },
  { row: "Opens from a mouse button or a knob", cells: [true, "Some", false] },
  { row: "Every desktop system", cells: [true, "Mostly one", "Rarely all"] },
  { row: "Price", cells: ["Free", "Free to about $40", "Hardware or a subscription"] },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: "What is NerveDeck?",
    a: "A radial menu, the overlay, and a grid of buttons, the deck, for your computer. Press a shortcut, a mouse button or a knob, and the overlay opens under your cursor with the actions for the app you're in. Pick one and it's gone.",
  },
  {
    q: "How is this different from a menu of keyboard shortcuts?",
    a: "Most radial menus press the app's shortcut for you, so they only work when that app is focused and its shortcut hasn't changed. NerveDeck's plugins talk to the app itself, over its own local connection or a companion extension. That's why mute works while you're in a game, and why the overlay knows you're muted. Where there's no plugin, a profile can still use the app's shortcuts.",
  },
  {
    q: "How do I open the overlay?",
    a: "Any key combination, the middle or side buttons of your mouse, or a knob on a macro pad. Hold it and release to pick, or press once and click. Arrow keys and number keys work too.",
  },
  {
    q: "Does the menu change with the app I'm in?",
    a: "Yes. A profile can open automatically for an app, so one shortcut shows debug actions in your code editor and scenes in your streaming app. Folders open another ring, and can hold folders of their own, as deep as you like.",
  },
  {
    q: "Do I need any extra hardware?",
    a: "No. The deck is a grid of buttons you can open on your desktop or keep as a sticky panel, and the NerveDeck phone app puts it on your phone or tablet over your Wi-Fi. You approve each device once.",
  },
  {
    q: "What can the phone do?",
    a: "Besides the deck, a phone can be a trackpad (or an air mouse you point with), a keyboard with the PC keys your phone lacks, a presentation clicker with a laser pointer and a talk timer, and a game controller. Each mode is off until you turn it on for that phone in NerveDeck. Game controller support depends on your computer's system; the Devices page in NerveDeck shows what yours can do.",
  },
  {
    q: "Do plugins cost extra?",
    a: "No. Every plugin is free and included, from voice chat and streaming to music, lights, smart home and code, plus system tools for each desktop. The plugins page lists them all, and anyone can write more with the open-source Rust SDK.",
  },
  {
    q: "Can I change how it looks?",
    a: "Pick from 14 themes, most with colour presets, from a quiet light overlay that follows your system accent to frosted glass and neon. The theme you pick on your computer reaches your phone too: the deck and every phone mode. Themes are HTML and CSS, so they can look like anything.",
  },
  {
    q: "How much does it cost?",
    a: "Nothing. NerveDeck is free and open source (GNU AGPL 3.0): no license key, no trial and no account, and plugins and themes are free too. The code is on GitHub.",
  },
  {
    q: "What does NerveDeck send over the internet?",
    a: "Only what updates, plugins and themes need. It watches your keyboard and mouse only to spot your trigger, and never records or sends that input. Profiles stay on your computer. No analytics, no telemetry, no NerveDeck servers, and this website has no trackers.",
  },
  {
    q: "Is NerveDeck related to Kando?",
    a: "The overlay's pointer handling, layout and drawing are adapted from Kando's menu code under its MIT license, with credit. Everything behind it is ours: the engine, triggers, profiles, plugins, the deck and the phone remote. If a pie menu is all you want, Kando is excellent.",
  },
];
