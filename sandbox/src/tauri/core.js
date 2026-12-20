// Stand-in for @tauri-apps/api/core: every invoke goes to the sandbox backend.
import { handle } from "../backend.js";
export const invoke = (cmd, args = {}) => handle(cmd, args);
export const convertFileSrc = (p) => p;
