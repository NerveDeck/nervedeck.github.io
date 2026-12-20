// Sample overlay and deck profiles for the sandbox: the shape the app's backend serves
// (`get_overlay_profile`, the deck's slices), so the real overlay code renders them unchanged.
//
// Icons are what a user's profile holds: a Lucide name ("mic") or an image file
// ("brand/discord.svg", like the app icons NerveDeck extracts). scripts/build-sandbox.mjs
// resolves every one into src/icons.generated.js.
//
// `note` (sandbox only) is how NerveDeck really runs the action; the site shows it.

let n = 0;
const id = (label) => `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${++n}`;

const button = (label, icon, note, extra = {}) => ({
  id: id(label), label, icon, note,
  kind: { type: "button", plugin: extra.plugin ?? "nervedeck-actions", action_type: extra.action ?? "demo", inputs: {} },
});
/** Two-state toggle. `states` [[value, label, icon], …]; the first is the default. */
const toggle = (label, icon, note, states, extra = {}) => ({
  id: extra.id ?? id(label), label, icon, note,
  kind: {
    type: "toggle", plugin: extra.plugin ?? "nervedeck-actions", action_type: "demo", inputs: {},
    default_state: states[0][0],
    states: states.map(([value, l, i]) => ({ value, label: l, icon: i })),
  },
});
const slider = (label, icon, note, { min = 0, max = 100, step = 1, unit = "%", id: sid } = {}) => ({
  id: sid ?? id(label), label, icon, note,
  kind: { type: "slider", plugin: "nervedeck-actions", action_type: "demo", inputs: {}, min, max, step, unit },
});
/** A ring a plugin fills in when it opens; `sample` [{ id, label, icon }] is what the sandbox answers with. */
const dynamic = (label, icon, note, sample) => ({
  id: id(label), label, icon, note,
  kind: { type: "dynamic", plugin: "nervedeck-actions", action_type: "demo", inputs: {}, sample },
});
/** A workflow: several actions from one item. `sets` [[instance id, state], …] is what it leaves behind (sandbox only). */
const multi = (label, icon, note, sets) => ({ id: id(label), label, icon, note, kind: { type: "multi", actions: [], sets } });
/** Opens another profile in place of this one. */
const link = (label, icon, profile_id) => ({ id: id(label), label, icon, kind: { type: "link", profile_id } });
const folder = (label, icon, items) => ({ id: id(label), label, icon, kind: { type: "folder", items } });
const profile = (pid, name, icon, items, extra = {}) => ({
  id: pid, name, icon, keybind: null, auto_open: extra.auto_open ?? null,
  placement: { mode: "cursor" }, anchored: false, hover_mode: false, items,
});

// ── Shared live items (one instance id, so every profile shows the same state) ──
const micToggle = (plugin = "discord") =>
  toggle("Mute", "mic", "Discord · local RPC pipe. No keystroke, works while you're in a game.",
    [["unmuted", "Mute", "mic"], ["muted", "Muted", "mic-off"]], { id: "discord-mute", plugin });
const deafenToggle = () =>
  toggle("Deafen", "headphones", "Discord · local RPC pipe",
    [["off", "Deafen", "headphones"], ["on", "Deafened", "headphone-off"]], { id: "discord-deafen", plugin: "discord" });

// ── Per-OS system actions ──
const OS_ACTIONS = {
  macos: {
    windows: folder("Windows", "app-window", [
      button("Left Half", "panel-left", "macOS Tools · Accessibility API"),
      button("Right Half", "panel-right", "macOS Tools · Accessibility API"),
      button("Fill", "maximize-2", "macOS Tools · Accessibility API"),
      button("Next Display", "monitor", "macOS Tools · Accessibility API"),
      button("Mission Control", "layout-dashboard", "macOS · Mission Control"),
      button("Next Space", "square-arrow-right", "macOS Tools · Spaces"),
    ]),
    next: () => button("Next Space", "square-arrow-right", "macOS Tools · Spaces"),
    lock: button("Lock Screen", "lock", "macOS · SACLockScreenImmediate"),
    screenshot: button("Screenshot", "camera", "macOS · the Screenshot app"),
    focus: toggle("Focus", "moon", "macOS · Do Not Disturb", [["off", "Focus", "moon"], ["on", "Focus On", "moon-star"]]),
    browser: button("Safari", "brand/safari.svg", "Launch app · focuses it when already open"),
    terminal: button("Terminal", "square-terminal", "Launch app"),
    files: button("Finder", "folder-open", "Launch app"),
  },
  windows: {
    windows: folder("Windows", "app-window", [
      button("Snap Left", "panel-left", "Windows Tools · Win32 window API"),
      button("Snap Right", "panel-right", "Windows Tools · Win32 window API"),
      button("Maximize", "maximize-2", "Windows Tools · Win32 window API"),
      button("Next Display", "monitor", "Windows Tools · Win32 window API"),
      button("Task View", "layout-dashboard", "Windows · Task View"),
      button("Next Desktop", "square-arrow-right", "Windows Tools · virtual desktops"),
    ]),
    next: () => button("Next Desktop", "square-arrow-right", "Windows Tools · virtual desktops"),
    lock: button("Lock", "lock", "Windows · LockWorkStation"),
    screenshot: button("Snip", "scissors", "Windows · ms-screenclip:"),
    focus: toggle("Focus", "moon", "Windows · Focus session", [["off", "Focus", "moon"], ["on", "Focus On", "moon-star"]]),
    browser: button("Firefox", "brand/firefox.svg", "Launch app · focuses it when already open"),
    terminal: button("Terminal", "square-terminal", "Launch app"),
    files: button("Explorer", "folder-open", "Launch app"),
  },
  linux: {
    windows: folder("Windows", "app-window", [
      button("Tile Left", "panel-left", "Linux Tools · KWin script / GNOME extension"),
      button("Tile Right", "panel-right", "Linux Tools · KWin script / GNOME extension"),
      button("Maximize", "maximize-2", "Linux Tools · KWin / GNOME Shell"),
      button("Next Display", "monitor", "Linux Tools · KWin / GNOME Shell"),
      button("Overview", "layout-dashboard", "Linux Tools · KWin / GNOME Shell"),
      button("Next Workspace", "square-arrow-right", "Linux Tools · D-Bus"),
    ]),
    next: () => button("Next Workspace", "square-arrow-right", "Linux Tools · D-Bus"),
    lock: button("Lock", "lock", "Linux · logind over D-Bus"),
    screenshot: button("Screenshot", "camera", "Linux · the screenshot portal"),
    focus: toggle("Do Not Disturb", "moon", "Linux · notifications over D-Bus", [["off", "Do Not Disturb", "moon"], ["on", "Quiet", "moon-star"]]),
    browser: button("Firefox", "brand/firefox.svg", "Launch app · focuses it when already open"),
    terminal: button("Terminal", "square-terminal", "Launch app"),
    files: button("Files", "folder-open", "Launch app"),
  },
};

// ── Overlay profiles ──
function desktop(os) {
  const a = OS_ACTIONS[os];
  return profile("desktop", "Everyday", "sparkles", [
    button("Play / Pause", "play", "Media key → the OS media session"),
    button("Next", "skip-forward", "Media key → the OS media session"),
    slider("Volume", "volume-2", "System volume · the OS audio API", { id: "system-volume" }),
    micToggle(),
    a.screenshot,
    folder("Apps", "layout-grid", [
      a.browser,
      button("VS Code", "brand/vscode.svg", "Launch app"),
      button("Spotify", "brand/spotify.svg", "Launch app"),
      button("Discord", "brand/discord.svg", "Launch app"),
      a.terminal,
      folder("Creative", "palette", [
        button("Figma", "brand/figma.svg", "Launch app"),
        button("Blender", "brand/blender.svg", "Launch app"),
        button("OBS Studio", "brand/obs.svg", "Launch app"),
        folder("Projects", "folder-heart", [
          button("Album Art", "image", "Open file"),
          button("Launch Video", "clapperboard", "Open file"),
          button("Brand Kit", "swatch-book", "Open folder"),
          button("Storyboard", "film", "Open file"),
        ]),
      ]),
      a.files,
    ]),
    a.windows,
    a.focus,
    a.lock,
  ]);
}

const discord = () => profile("discord", "Discord", "brand/discord.svg", [
  micToggle(),
  deafenToggle(),
  folder("Voice", "volume-2", [
    button("General", "hash", "Discord · join voice channel"),
    button("Squad", "gamepad-2", "Discord · join voice channel"),
    button("Music", "music", "Discord · join voice channel"),
    button("Leave", "phone-off", "Discord · leave voice"),
  ]),
  folder("Soundboard", "audio-lines", [
    button("Airhorn", "megaphone", "Discord · soundboard"),
    button("Applause", "hand-heart", "Discord · soundboard"),
    button("Drumroll", "drum", "Discord · soundboard"),
    button("Sad Trombone", "frown", "Discord · soundboard"),
  ]),
  toggle("Camera", "video", "Discord · camera toggle", [["off", "Camera", "video-off"], ["on", "Camera On", "video"]], { plugin: "discord" }),
  toggle("Go Live", "cast", "Discord · screen share", [["off", "Go Live", "cast"], ["on", "Sharing", "screen-share"]], { plugin: "discord" }),
  slider("Voice Volume", "speaker", "Discord · output volume", { id: "discord-volume" }),
  button("Push to Talk", "mic-vocal", "Discord · hold action: talks while held"),
], { auto_open: { process: "Discord" } });

const game = (os) => profile("game", "In Game", "gamepad-2", [
  micToggle(),
  slider("Game Volume", "volume-2", "Per-app volume · just this game, not the system", { id: "game-volume" }),
  folder("Music", "music", [
    button("Play / Pause", "play", "Spotify · SMTC / AppleScript / MPRIS"),
    button("Next", "skip-forward", "Spotify · SMTC / AppleScript / MPRIS"),
    toggle("Like", "heart", "Spotify · Web API", [["off", "Like", "heart"], ["on", "Liked", "heart-handshake"]], { plugin: "spotify" }),
    slider("Music Volume", "volume-1", "Spotify · per-app volume", { id: "music-volume" }),
  ]),
  button("Save Replay", "history", "OBS · replay buffer over obs-websocket"),
  button("Clip", "scissors", "OBS · chapter marker"),
  deafenToggle(),
  OS_ACTIONS[os].next(),
  folder("Squad", "users", [
    button("Join Squad", "gamepad-2", "Discord · join voice channel"),
    button("Airhorn", "megaphone", "Discord · soundboard"),
    button("Leave", "phone-off", "Discord · leave voice"),
  ]),
], { auto_open: { process: "game" } });

const obs = () => profile("obs", "OBS Studio", "brand/obs.svg", [
  toggle("Go Live", "radio", "OBS · obs-websocket v5, live state on the item", [["off", "Go Live", "radio"], ["on", "LIVE", "radio-tower"]], { plugin: "obs" }),
  toggle("Record", "circle-dot", "OBS · obs-websocket v5", [["off", "Record", "circle-dot"], ["on", "Recording", "circle-stop"]], { plugin: "obs" }),
  folder("Scenes", "clapperboard", [
    button("Camera", "video", "OBS · switch scene"),
    button("Screen", "monitor", "OBS · switch scene"),
    button("Be Right Back", "coffee", "OBS · switch scene"),
    button("Starting Soon", "timer", "OBS · switch scene"),
  ]),
  button("Save Replay", "history", "OBS · replay buffer"),
  micToggle(),
  button("Marker", "bookmark", "OBS · chapter marker"),
  toggle("Virtual Cam", "webcam", "OBS · virtual camera", [["off", "Virtual Cam", "webcam"], ["on", "Cam On", "camera"]], { plugin: "obs" }),
  slider("Mic Gain", "mic-vocal", "OBS · audio mixer", { id: "obs-mic" }),
], { auto_open: { process: "obs" } });

const vscode = (os) => profile("vscode", "VS Code", "brand/vscode.svg", [
  button("Command Palette", "terminal", "VS Code · NerveDeck companion extension"),
  folder("Debug", "bug", [
    button("Start", "play", "VS Code · debug API"),
    button("Step Over", "redo-2", "VS Code · debug API"),
    button("Step Into", "arrow-down-to-line", "VS Code · debug API"),
    button("Stop", "square", "VS Code · debug API"),
  ]),
  button("Claude 42%", "brand/claude.svg", "Coding Agents · your plan's usage, live on the item"),
  button("CPU 23%", "cpu", "System Stats · live on the item"),
  button("GPU 61%", "microchip", "System Stats · live on the item"),
  button("RAM 18 GB", "memory-stick", "System Stats · live on the item"),
  folder("Git", "git-branch", [
    button("Commit", "git-commit-horizontal", "VS Code · source control"),
    button("Push", "upload", "VS Code · source control"),
    button("Pull", "download", "VS Code · source control"),
    button("Branches", "git-fork", "VS Code · source control"),
  ]),
  button("Run Task", "list-checks", "VS Code · tasks API"),
], { auto_open: { process: "Code" } });

const spotify = () => profile("spotify", "Spotify", "brand/spotify.svg", [
  button("Play / Pause", "play", "Spotify · SMTC / AppleScript / MPRIS"),
  button("Next", "skip-forward", "Spotify · SMTC / AppleScript / MPRIS"),
  toggle("Like", "heart", "Spotify · Web API", [["off", "Like", "heart"], ["on", "Liked", "heart-handshake"]], { plugin: "spotify" }),
  slider("Volume", "volume-2", "Spotify · per-app volume", { id: "music-volume" }),
  folder("Playlists", "list-music", [
    button("Focus", "brain", "Spotify · Web API"),
    button("Gym", "dumbbell", "Spotify · Web API"),
    button("Chill", "moon", "Spotify · Web API"),
    button("Discover", "compass", "Spotify · Web API"),
  ]),
  toggle("Shuffle", "shuffle", "Spotify · Web API", [["off", "Shuffle", "shuffle"], ["on", "Shuffle On", "shuffle"]], { plugin: "spotify" }),
  button("Previous", "skip-back", "Spotify · SMTC / AppleScript / MPRIS"),
], { auto_open: { process: "Spotify" } });

// The website's tour of the overlay (components/sections/overlay-story.tsx): one of each kind of item on
// a ring, and the profile its link opens. Names are the same on every OS, since the tour's script
// finds items by name.
const tour = () => profile("tour", "Everyday", "sparkles", [
  button("Screenshot", "camera", "The system's own screenshot tool"),
  micToggle(),
  folder("Music", "music", [
    button("Play / Pause", "play", "Spotify · SMTC / AppleScript / MPRIS"),
    button("Next", "skip-forward", "Spotify · SMTC / AppleScript / MPRIS"),
    toggle("Like", "heart", "Spotify · Web API", [["off", "Like", "heart"], ["on", "Liked", "heart-handshake"]], { plugin: "spotify" }),
    slider("Volume", "volume-2", "Spotify · per-app volume, set as you sweep", { id: "music-volume" }),
  ]),
  dynamic("Windows", "app-window", "Switch window · the list is read when the ring opens", [
    { id: "w-code", label: "VS Code", icon: "brand/vscode.svg" },
    { id: "w-spotify", label: "Spotify", icon: "brand/spotify.svg" },
    { id: "w-discord", label: "Discord", icon: "brand/discord.svg" },
    { id: "w-figma", label: "Figma", icon: "brand/figma.svg" },
    { id: "w-terminal", label: "Terminal", icon: "square-terminal" },
  ]),
  multi("Start Stream", "rocket", "Workflow · go live, start recording, unmute", [["tour-live", "on"], ["tour-rec", "on"], ["discord-mute", "unmuted"]]),
  link("Streaming", "clapperboard", "tour-stream"),
  button("Lock", "lock", "The system's own lock call"),
]);

const tourStream = () => profile("tour-stream", "Streaming", "radio-tower", [
  toggle("Go Live", "radio", "OBS · obs-websocket v5, live state on the item", [["off", "Go Live", "radio"], ["on", "LIVE", "radio-tower"]], { id: "tour-live", plugin: "obs" }),
  toggle("Record", "circle-dot", "OBS · obs-websocket v5", [["off", "Record", "circle-dot"], ["on", "Recording", "circle-stop"]], { id: "tour-rec", plugin: "obs" }),
  folder("Scenes", "clapperboard", [
    button("Camera", "video", "OBS · switch scene"),
    button("Screen", "monitor", "OBS · switch scene"),
    button("Be Right Back", "coffee", "OBS · switch scene"),
  ]),
  micToggle(),
  button("Marker", "bookmark", "OBS · chapter marker"),
  slider("Mic Gain", "mic-vocal", "OBS · audio mixer", { id: "obs-mic" }),
]);

/** Every overlay profile for `os`, by id. */
export function overlayProfiles(os = "macos") {
  n = 0;
  // New profiles go last: item ids count up in this order, and recordings name them.
  const list = [desktop(os), discord(), game(os), obs(), vscode(os), spotify(), tour(), tourStream()];
  return Object.fromEntries(list.map((p) => [p.id, p]));
}

/** Live state the app starts with (instance id → runtime). */
export const INITIAL_STATES = {
  "system-volume": { state: 40 },
  "game-volume": { state: 70 },
  "music-volume": { state: 55 },
  "discord-volume": { state: 80 },
  "obs-mic": { state: 65 },
};

// ── Deck (the phone remote / desktop deck) ──
const cell = (label, icon, note, extra = {}) => ({ id: id(label), label, icon, note, show_title: !icon.startsWith("brand/"), kind: { type: "button", plugin: "nervedeck-actions", action_type: "demo", inputs: {} }, ...extra });
const cellToggle = (label, icon, note, states, extra = {}) => ({ ...toggle(label, icon, note, states, extra), show_title: true });
const EMPTY = null;
/** A horizontal slider cell `length` cells long (the cells after it in the row are `SPAN`). */
const cellSlider = (label, icon, note, sid, length = 2) => ({
  ...slider(label, icon, note, { id: sid }), show_title: true,
  kind: { ...slider(label, icon, note, { id: sid }).kind, span: { axis: "row", length } },
});
/** The cells a slider covers after its first. */
export const SPAN = { span: true };

/** The streaming cells both decks share (short labels: a phone cell is small). */
const DECK_CORE = () => ({
  live: cellToggle("Go Live", "radio", "OBS · obs-websocket", [["off", "Live", "radio"], ["on", "On Air", "radio-tower"]], { id: "deck-live" }),
  rec: cellToggle("Record", "circle-dot", "OBS · obs-websocket", [["off", "Rec", "circle-dot"], ["on", "REC", "circle-stop"]], { id: "deck-rec" }),
  replay: cell("Replay", "history", "OBS · replay buffer"),
  marker: cell("Mark", "bookmark", "OBS · chapter marker"),
  cam: cell("Cam", "video", "OBS · switch scene"),
  screen: cell("Screen", "monitor", "OBS · switch scene"),
  brb: cell("BRB", "coffee", "OBS · switch scene"),
  soon: cell("Soon", "timer", "OBS · switch scene"),
  mute: cellToggle("Mute", "mic", "Discord · local RPC", [["unmuted", "Mic", "mic"], ["muted", "Muted", "mic-off"]], { id: "discord-mute" }),
  deafen: cellToggle("Deafen", "headphones", "Discord · local RPC", [["off", "Deaf", "headphones"], ["on", "Deaf", "headphone-off"]], { id: "discord-deafen" }),
  horn: cell("Horn", "megaphone", "Discord · soundboard"),
  discord: cell("Discord", "brand/discord.svg", "Launch app"),
  light: cellToggle("Key Light", "lamp-desk", "Elgato · LAN HTTP", [["on", "Light", "lamp-desk"], ["off", "Off", "lamp"]], { id: "deck-light" }),
  hue: cell("Hue", "lightbulb", "Philips Hue · bridge local API"),
  ad: cell("Ad", "badge-dollar-sign", "Twitch · Helix API"),
  clip: cell("Clip", "scissors", "Twitch · Helix API"),
  play: cell("Play", "play", "Spotify · media session"),
  next: cell("Next", "skip-forward", "Spotify · media session"),
  like: cellToggle("Like", "heart", "Spotify · Web API", [["off", "Like", "heart"], ["on", "Liked", "heart-handshake"]], { id: "spotify-like" }),
  spotify: cell("Spotify", "brand/spotify.svg", "Launch app"),
  shot: cell("Shot", "camera", "System screenshot tool"),
  lock: cell("Lock", "lock", "OS lock screen"),
  code: cell("VS Code", "brand/vscode.svg", "Launch app"),
  steam: cell("Steam", "brand/steam.svg", "Launch app"),
  gameVol: cellSlider("Game", "gamepad-2", "Per-app volume", "game-volume"),
  musicVol: cellSlider("Music", "music", "Spotify · per-app volume", "music-volume"),
});

/**
 * Deck cells in reading order for a `cols`-wide grid (null = empty cell).
 * "phone": 4 × 6, the phone remote. "tablet": 8 × 8, the full deck on an iPad or the desktop.
 */
export function deckSlices(layout = "phone") {
  n = 1000;
  const c = DECK_CORE();
  if (layout === "phone") {
    return [c.live, c.rec, c.replay, c.marker, c.cam, c.screen, c.brb, c.soon, c.mute, c.deafen, c.horn, c.discord,
      c.gameVol, SPAN, c.musicVol, SPAN, c.light, c.hue, c.play, c.next, c.like, c.spotify, c.shot, c.lock];
  }
  const more = {
    chat: cell("Chat", "message-square", "Twitch · chat mode"),
    emote: cell("Emote", "smile", "Twitch · emote-only mode"),
    poll: cell("Poll", "chart-bar", "Twitch · Helix API"),
    raid: cell("Raid", "users", "Twitch · Helix API"),
    vcam: cell("V-Cam", "webcam", "OBS · virtual camera"),
    stats: cell("Stats", "activity", "OBS · stream stats"),
    gen: cell("Lobby", "hash", "Discord · voice channel"),
    squad: cell("Squad", "gamepad-2", "Discord · voice channel"),
    leave: cell("Leave", "phone-off", "Discord · leave voice"),
    applause: cell("Clap", "hand-heart", "Discord · soundboard"),
    ring: cell("Ring", "sun", "Elgato · ring light"),
    warm: cell("Warm", "thermometer-sun", "Elgato · colour temperature"),
    movie: cell("Movie", "popcorn", "Philips Hue · scene"),
    focus: cell("Focus", "lamp", "Philips Hue · scene"),
    prev: cell("Prev", "skip-back", "Spotify · media session"),
    shuffle: cell("Mix", "shuffle", "Spotify · Web API"),
    term: cell("Term", "square-terminal", "Launch app"),
    debug: cell("Debug", "bug", "VS Code · debug API"),
    build: cell("Build", "hammer", "VS Code · tasks API"),
    claude: cell("Claude", "brand/claude.svg", "Coding Agents · plan usage"),
    figma: cell("Figma", "brand/figma.svg", "Launch app"),
    browser: cell("Firefox", "brand/firefox.svg", "Launch app"),
    snapL: cell("Left", "panel-left", "Window tools"),
    snapR: cell("Right", "panel-right", "Window tools"),
    max: cell("Max", "maximize-2", "Window tools"),
    dnd: cell("Quiet", "moon", "Do not disturb"),
    weather: cell("12°", "cloud-sun", "Weather · Open-Meteo"),
    clock: cell("Timer", "alarm-clock", "Clocks · timer"),
    volUp: cell("Vol +", "volume-2", "System volume"),
    volDown: cell("Vol −", "volume-1", "System volume"),
    bright: cell("Bright", "sun-medium", "Display brightness"),
    sleep: cell("Sleep", "power", "OS sleep"),
    notes: cell("Notes", "notebook-pen", "Open file"),
    mail: cell("Mail", "mail", "Launch app"),
    cal: cell("Today", "calendar", "Launch app"),
    folder: cell("Work", "folder-open", "Open folder"),
    deck2: cell("Scenes", "folder", "Deck folder"),
    page2: cell("Page 2", "layers", "Deck folder"),
    settings: cell("Prefs", "settings", "Opens NerveDeck"),
    help: cell("Help", "circle-help", "Opens the docs"),
  };
  const m = more;
  // The left half is the phone's 4 × 8 (the Android app shows the top-left corner of the grid).
  const rows = [
    c.live, c.rec, c.replay, c.marker, m.vcam, m.stats, m.chat, m.emote,
    c.cam, c.screen, c.brb, c.soon, m.deck2, m.poll, m.raid, c.ad,
    c.mute, c.deafen, c.horn, c.discord, m.gen, m.squad, m.leave, m.applause,
    c.gameVol, SPAN, c.musicVol, SPAN, m.volUp, m.volDown, m.bright, m.sleep,
    c.light, c.hue, c.play, c.next, m.ring, m.warm, m.movie, m.focus,
    c.like, c.spotify, c.shot, c.lock, m.prev, m.shuffle, m.notes, m.mail,
    c.clip, c.code, c.steam, m.term, m.debug, m.build, m.claude, m.figma,
    m.browser, m.snapL, m.snapR, m.max, m.dnd, m.weather, m.clock, m.settings,
  ];
  return layout === "wide" ? rows.slice(0, 32) : rows;
}

/** Every icon any profile or deck uses (the build resolves these). */
export function allIcons() {
  const out = new Set();
  const walk = (it) => {
    if (it.icon) out.add(it.icon);
    for (const s of it.kind?.states ?? []) if (s.icon) out.add(s.icon);
    for (const c of it.kind?.items ?? []) walk(c);
    for (const c of it.kind?.sample ?? []) walk(c);
    for (const c of it.items ?? []) walk(c);
  };
  for (const os of ["macos", "windows", "linux"]) Object.values(overlayProfiles(os)).forEach(walk);
  [...deckSlices("phone"), ...deckSlices("tablet"), ...deckGrid()].filter((s) => s && !s.span).forEach(walk);
  return [...out].sort();
}

/** Bind a cell to a real plugin action (so the editor's inspector names it). */
const act = (c, plugin, action) => ({ ...c, kind: { ...c.kind, plugin, action_type: action } });
/** A resized tile: `cols` × `rows` cells. */
const block = (c, cols, rows) => ({ ...c, kind: { ...c.kind, size: { cols, rows } } });
/** A vertical slider `length` cells tall. */
const vslider = (label, icon, note, sid, length, plugin, action) =>
  act({ ...slider(label, icon, note, { id: sid }), show_title: true, kind: { ...slider(label, icon, note, { id: sid }).kind, span: { axis: "col", length } } }, plugin, action);

/**
 * The 8 × 8 deck as the app stores it (`get_deck_profile`): 64 cells, empty ones explicit, the
 * cells a resized tile or slider covers as `slider_span` (owner = the anchor). The deck editor,
 * the phone (landscape: the top 4 rows) and the iPad (the top 6 rows) all show it. Resized tiles
 * and vertical sliders are on purpose: a deck that isn't just a grid of squares.
 */
export function deckGrid() {
  n = 2000;
  const c = DECK_CORE();
  const m = (label, icon, note) => cell(label, icon, note);
  const T = act(block({ ...c.live, label: "Go Live" }, 2, 2), "obs", "obs-stream-7bf73cfe");
  const sp = act(block({ ...c.spotify, show_title: false }, 2, 2), "spotify", "spotify-now-playing-6e941857");
  const _ = SPAN;
  const rows = [
    T, _, act(c.rec, "obs", "obs-record-ed72741a"), act(c.replay, "obs", "obs-replay-buffer-save-96e7eed3"), act(c.mute, "discord", "discord-mute-7a489323"), act(c.deafen, "discord", "discord-deafen-603baf7b"),
    vslider("Game", "gamepad-2", "Per-app volume", "game-volume", 3, "obs", "obs-source-volume-8d3b1f9f"), vslider("Music", "music", "Spotify · per-app volume", "music-volume", 3, "obs", "obs-source-volume-8d3b1f9f"),
    _, _, act(c.cam, "obs", "obs-scene-a2ac83d5"), act(c.screen, "obs", "obs-scene-a2ac83d5"), act(c.brb, "obs", "obs-scene-a2ac83d5"), act(c.soon, "obs", "obs-scene-a2ac83d5"), _, _,
    sp, _, act(c.light, "elgato-lights", "elgato-lights-power-a5198065"), act(c.hue, "hue", "hue-power-c803a9e3"), act(c.horn, "discord", "discord-soundboard-a7fbd098"), c.discord, _, _,
    _, _, act(c.play, "spotify", "spotify-play-pause-d77d199a"), act(c.next, "spotify", "spotify-next-fd90e8b4"), c.like, act(c.marker, "obs", "obs-chapter-marker-4be527eb"), c.shot, c.lock,
    act(m("V-Cam", "webcam", "OBS · virtual camera"), "obs", "obs-virtual-cam-104c20ef"), act(m("Stats", "activity", "OBS · stream stats"), "obs", "obs-stats-de414a1a"),
    act(m("Emote", "smile", "Twitch · emote-only mode"), "twitch", "twitch-emote-only-78e275d1"), act(m("Slow", "turtle", "Twitch · slow mode"), "twitch", "twitch-slow-mode-1c1086e4"),
    act(c.ad, "twitch", "twitch-ad-break-2589cdbb"), act(c.clip, "twitch", "twitch-create-clip-c25ad0ed"), act(m("Mark", "flag", "Twitch · stream marker"), "twitch", "twitch-marker-4527abc3"), act(m("Viewers", "users", "Twitch · viewers"), "twitch", "twitch-viewers-9b976266"),
    act(m("Lobby", "hash", "Discord · voice channel"), "discord", "discord-join-voice-channel-9bd9896e"), act(m("Leave", "phone-off", "Discord · leave voice"), "discord", "discord-leave-voice-channel-163b1b68"),
    act(m("Video", "video", "Discord · camera"), "discord", "discord-video-toggle-afe8a8ec"), act(m("Share", "screen-share", "Discord · go live"), "discord", "discord-stream-toggle-08e6a7d0"),
    act(m("Ring", "sun", "Elgato · brightness"), "elgato-lights", "elgato-lights-set-brightness-fe0f99b3"), act(m("Warm", "thermometer-sun", "Elgato · colour temperature"), "elgato-lights", "elgato-lights-set-temperature-2a4bb305"),
    act(m("Movie", "popcorn", "Philips Hue · scene"), "hue", "hue-scene-771cabe1"), act(m("Focus", "lamp", "Philips Hue · scene"), "hue", "hue-scene-771cabe1"),
    act(m("Prev", "skip-back", "Spotify · media session"), "spotify", "spotify-previous-d6cb8ade"), m("Notes", "notebook-pen", "Open file"), m("Mail", "mail", "Launch app"), m("Term", "square-terminal", "Launch app"),
    c.code, c.steam, m("Claude", "brand/claude.svg", "Coding Agents · plan usage"), m("Figma", "brand/figma.svg", "Launch app"),
    m("Firefox", "brand/firefox.svg", "Launch app"), m("Left", "panel-left", "Window tools"), m("Right", "panel-right", "Window tools"), m("Max", "maximize-2", "Window tools"),
    m("Quiet", "moon", "Do not disturb"), m("12°", "cloud-sun", "Weather · Open-Meteo"), m("Timer", "alarm-clock", "Clocks · timer"), m("Prefs", "settings", "Opens NerveDeck"),
  ];
  if (rows.length !== 64) throw new Error(`deckGrid: ${rows.length} cells, want 64`);
  // Covered cells point at their anchor.
  const out = rows.map((s, i) => (!s ? { id: `empty-${i}`, label: "", icon: null, show_title: false, kind: { type: "empty" } } : s));
  rows.forEach((s, i) => {
    if (!s || s.span) return;
    const k = s.kind ?? {};
    const shape = k.type === "slider" && k.span ? (k.span.axis === "col" ? [1, k.span.length] : [k.span.length, 1]) : k.size ? [k.size.cols, k.size.rows] : [1, 1];
    for (let r = 0; r < shape[1]; r++) for (let q = 0; q < shape[0]; q++) {
      const j = i + r * 8 + q;
      if (j === i) continue;
      if (!rows[j]?.span) throw new Error(`deckGrid: cell ${j} under ${s.label} isn't free`);
      out[j] = { id: `span-${j}`, label: "", icon: null, kind: { type: "slider_span", owner: s.id } };
    }
  });
  return out;
}

/** The deck profiles the editor lists (the first one is open). */
export function deckProfiles() {
  const grid = deckGrid();
  const blank = () => Array.from({ length: 64 }, (_, i) => ({ id: `empty-${i}`, label: "", icon: null, show_title: false, kind: { type: "empty" } }));
  const p = (id, name, icon, slices) => ({ id, name, icon, show_labels: true, auto_open: null, slices });
  return [p("stream", "Streaming", "radio", grid), p("desk", "Desktop", "monitor", blank()), p("music", "Music", "music", blank()), p("meetings", "Meetings", "video", blank())];
}
