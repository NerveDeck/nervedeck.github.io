// Stand-in for @tauri-apps/api/event. The sandbox backend and director `emit`.
const listeners = new Map();
export async function listen(name, cb) {
  if (!listeners.has(name)) listeners.set(name, new Set());
  listeners.get(name).add(cb);
  return () => listeners.get(name)?.delete(cb);
}
export const once = listen;
export function emit(name, payload) {
  for (const cb of listeners.get(name) ?? []) cb({ event: name, payload });
}
