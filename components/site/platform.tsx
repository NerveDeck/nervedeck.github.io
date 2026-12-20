"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import type { OS } from "@/lib/site";

/**
 * Who is visiting, decided once before first paint (VISITOR_SCRIPT, inlined in app/layout.tsx):
 * "macos" | "windows" | "linux" for a desktop, "all" for a phone or tablet (they can't run the app)
 * and for anything unknown. The page's copy never names a platform; everything under it is tailored
 * to this value, so a desktop visitor only ever reads about their own system. There is no switcher.
 * `?os=macos|windows|linux|all` in the URL overrides it, for testing.
 */
export type Visitor = OS | "all";

export const VISITOR_SCRIPT = `(function(){try{
var d=document.documentElement,q=new URLSearchParams(location.search).get("os");
var ua=navigator.userAgent,p=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||"";
var touchMac=/Mac/i.test(p)&&navigator.maxTouchPoints>1;
var mobile=(navigator.userAgentData&&navigator.userAgentData.mobile)||/Android|iPhone|iPad|iPod|Mobi|Tablet/i.test(ua)||touchMac;
var g=mobile?"all":/Mac/i.test(p+ua)?"macos":/Win/i.test(p+ua)?"windows":/CrOS/i.test(ua)?"all":/Linux|X11/i.test(p+ua)?"linux":"all";
var o=["macos","windows","linux","all"];
d.dataset.visitor=o.indexOf(q)>=0?q:g;
}catch(e){document.documentElement.dataset.visitor="all"}})();`;

const noop = () => () => {};
const readVisitor = (): Visitor => {
  const v = document.documentElement.dataset.visitor;
  return v === "macos" || v === "windows" || v === "linux" ? v : "all";
};

/**
 * The visitor, as VISITOR_SCRIPT decided. "all" during server render, so the first paint is the
 * neutral one and never another platform's.
 */
export function useVisitor(): Visitor {
  return useSyncExternalStore(noop, readVisitor, () => "all");
}

/**
 * A concrete OS for content that needs one (films of the app, a plugin's downloads): the visitor's,
 * or macOS for "all", where nothing shown names it.
 */
export function useOS(): OS {
  const v = useVisitor();
  return v === "all" ? "macos" : v;
}
/** The visitor's own OS for downloads; macOS when it can't be told (phones see no OS names). */
export const useVisitorOS = useOS;

/** True once mounted on the client (the visitor is known). */
export function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false);
}

/** Pick per-visitor content: `useByVisitor({ macos, windows, linux, all })`. */
export function useByVisitor<T>(map: Record<Visitor, T>): T {
  return map[useVisitor()];
}

const Ctx = createContext<null>(null);
export const usePlatform = () => useContext(Ctx);
export function PlatformProvider({ children }: { children: React.ReactNode }) {
  return <Ctx.Provider value={null}>{children}</Ctx.Provider>;
}
