// Stand-in for @tauri-apps/api/window and webviewWindow (the deck code imports them).
const win = new Proxy({}, { get: (_, k) => (k === "label" ? "sandbox" : async () => {}) });
export const getCurrentWindow = () => win;
export const getCurrentWebviewWindow = () => win;
export const Window = class {};
export const WebviewWindow = class {};
export const LogicalSize = class { constructor(w, h) { this.width = w; this.height = h; } };
export const LogicalPosition = class { constructor(x, y) { this.x = x; this.y = y; } };
