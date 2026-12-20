// The app's own overlay window (NerveDeck/app/src/overlay/runtime/main.js), unchanged, with the
// sandbox backend behind its Tauri calls. The director loads first so it sees every event.
import "./director.js";
import "@/overlay/runtime/main.js";
