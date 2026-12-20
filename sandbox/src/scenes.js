// Scripted moments, recorded on a transparent background by scripts/record.mjs and played by the
// website. Each step is a director call (director.js): ["open", profile, at], ["move", target, ms],
// ["click"], ["release"], ["dismiss"], ["wait", ms], ["theme", id, preset], ["setPointer", at].
//
// Targets: an item's name as it shows right now ("Muted" after muting), { value } for a slider
// stop, { x, y } as fractions of the frame, or "center".
//
// `size` is the frame the scene is framed for; `bg` names the background plate composite.mjs puts
// under it for the website's videos.

const C = { x: 0.5, y: 0.5 };

export const SCENES = {
  // Hero: the everyday overlay, a folder inside a folder inside a folder.
  "everyday": {
    title: "Folders in folders",
    bg: "desktop",
    steps: [
      ["setPointer", { x: 0.5, y: 0.62 }],
      ["wait", 400],
      ["open", "desktop"],
      ["wait", 500],
      ["move", "Play / Pause", 520],
      ["wait", 260],
      ["move", "Volume", 380],
      ["wait", 260],
      ["move", "Apps", 420],
      ["wait", 220],
      ["click"],
      ["wait", 420],
      ["move", "Creative", 460],
      ["wait", 200],
      ["click"],
      ["wait", 420],
      ["move", "Projects", 460],
      ["wait", 200],
      ["click"],
      ["wait", 460],
      ["move", "Launch Video", 480],
      ["wait", 500],
      ["release"],
      ["wait", 900],
    ],
  },

  // In a game, mute Discord without leaving it; open again: the item says Muted.
  "discord-mute": {
    title: "Mute Discord mid-match",
    bg: "game",
    steps: [
      ["setPointer", { x: 0.56, y: 0.56 }],
      ["wait", 500],
      ["open", "game"],
      ["wait", 450],
      ["move", "Mute", 460],
      ["wait", 420],
      ["release"],
      ["wait", 1100],
      ["open", "game"],
      ["wait", 300],
      ["move", "Muted", 420],
      ["wait", 1300],
      ["move", "center", 380],
      ["release"],
      ["wait", 700],
    ],
  },

  // Turn just the game up: a slider ring on the overlay.
  "game-volume": {
    title: "Turn the game up, not the system",
    bg: "game",
    steps: [
      ["setPointer", { x: 0.5, y: 0.56 }],
      ["wait", 400],
      ["open", "game"],
      ["wait", 450],
      ["move", "Game Volume", 460],
      ["wait", 260],
      ["click"],
      ["wait", 520],
      ["move", { value: 75 }, 300],
      ["wait", 120],
      ["move", { value: 85 }, 260],
      ["wait", 120],
      ["move", { value: 95 }, 260],
      ["wait", 500],
      ["click"],
      ["wait", 1000],
    ],
  },

  // Soundboard from a nested ring, in a voice call.
  "discord-soundboard": {
    title: "Airhorn on cue",
    bg: "voice",
    steps: [
      ["setPointer", { x: 0.52, y: 0.54 }],
      ["wait", 400],
      ["open", "discord"],
      ["wait", 420],
      ["move", "Deafen", 420],
      ["wait", 240],
      ["move", "Soundboard", 420],
      ["wait", 200],
      ["click"],
      ["wait", 460],
      ["move", "Airhorn", 460],
      ["wait", 500],
      ["release"],
      ["wait", 900],
    ],
  },

  // OBS: go live, and the item turns into LIVE; then cut to Be Right Back.
  "obs-live": {
    title: "Go live, cut to BRB",
    bg: "stream",
    steps: [
      ["setPointer", { x: 0.5, y: 0.55 }],
      ["wait", 400],
      ["open", "obs"],
      ["wait", 420],
      ["move", "Go Live", 440],
      ["wait", 380],
      ["release"],
      ["wait", 1000],
      ["open", "obs"],
      ["wait", 320],
      ["move", "LIVE", 360],
      ["wait", 700],
      ["move", "Scenes", 420],
      ["wait", 200],
      ["click"],
      ["wait", 460],
      ["move", "Be Right Back", 460],
      ["wait", 500],
      ["release"],
      ["wait", 900],
    ],
  },

  // VS Code: debug ring.
  "vscode-debug": {
    title: "Debug without the shortcuts",
    bg: "code",
    steps: [
      ["setPointer", { x: 0.55, y: 0.5 }],
      ["wait", 400],
      ["open", "vscode"],
      ["wait", 420],
      ["move", "Claude 42%", 460],
      ["wait", 600],
      ["move", "Debug", 420],
      ["wait", 200],
      ["click"],
      ["wait", 460],
      ["move", "Start", 440],
      ["wait", 500],
      ["release"],
      ["wait", 900],
    ],
  },

  // Spotify: like the song that's playing.
  "spotify-like": {
    title: "Like the song, keep working",
    bg: "music",
    steps: [
      ["setPointer", { x: 0.5, y: 0.55 }],
      ["wait", 400],
      ["open", "spotify"],
      ["wait", 420],
      ["move", "Next", 420],
      ["wait", 240],
      ["move", "Like", 360],
      ["wait", 400],
      ["release"],
      ["wait", 900],
      ["open", "spotify"],
      ["wait", 300],
      ["move", "Liked", 380],
      ["wait", 1100],
      ["move", "center", 300],
      ["release"],
      ["wait", 600],
    ],
  },

  // One overlay, many looks.
  "themes": {
    title: "Themes",
    bg: "desktop",
    steps: [
      ["setPointer", C],
      ["open", "desktop"],
      ["wait", 300],
      ["move", "Play / Pause", 500],
      ["wait", 500],
      ["theme", "frost"],
      ["move", "Volume", 420],
      ["wait", 700],
      ["theme", "neon-grid"],
      ["move", "Mute", 420],
      ["wait", 700],
      ["theme", "paper"],
      ["move", "Apps", 420],
      ["wait", 700],
      ["theme", "aurora"],
      ["move", "Windows", 420],
      ["wait", 700],
      ["theme", "nervedeck-dark"],
      ["move", "center", 300],
      ["release"],
      ["wait", 500],
    ],
  },
};
