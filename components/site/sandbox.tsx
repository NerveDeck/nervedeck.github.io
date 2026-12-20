"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import type { OS } from "@/lib/site";
import { KnobLoader } from "@/components/site/knob-loader";

/** What the sandbox reports (sandbox/src/director.js, deck-entry.jsx). */
export type SandboxEvent =
  | { kd: "ready" }
  | { kd: "opened"; profile: string }
  | { kd: "closed" }
  | { kd: "visitor" }
  /** With ?cam=1: the pointer and the middle of the open ring (fractions of the frame), and whether the pointer is on an item. */
  | { kd: "cam"; px: number; py: number; cx: number | null; cy: number | null; open: boolean; on: boolean }
  | { kd: "executed"; id: string; label: string; name: string; note: string; state: string | number | null; value: number | null; icon?: string }
  | { kd: "done" | "error"; cmd: string; token: number; message?: string; data?: unknown };

export type SandboxHandle = {
  /** Send a director command; resolves when it has run, with what it returned. */
  send: (cmd: Record<string, unknown>) => Promise<unknown>;
  /** Send without waiting for an answer (scroll seeks: dozens a second). */
  post: (cmd: Record<string, unknown>) => void;
};

let tokens = 0;

/**
 * The real overlay (public/sandbox, the app's own overlay or deck code on sample data) in a
 * transparent iframe, optionally over a background plate (public/plates).
 */
export const Sandbox = forwardRef<
  SandboxHandle,
  {
    kind?: "overlay" | "deck" | "editor" | "preview";
    os: OS;
    plate?: string | null;
    query?: Record<string, string>;
    title: string;
    className?: string;
    /** Load the frames only once near the viewport. */
    lazy?: boolean;
    onEvent?: (e: SandboxEvent) => void;
    children?: React.ReactNode;
  }
>(function Sandbox({ kind = "overlay", os, plate = null, query = {}, title, className = "", lazy = true, onEvent, children }, ref) {
  const frame = useRef<HTMLIFrameElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  // Frames mount after hydration: a frame in the server HTML can load and say "ready" before
  // anything here is listening.
  useEffect(() => {
    if (!lazy) setNear(true);
  }, [lazy]);
  const [ready, setReady] = useState(false);
  // What send/post check: set the moment "ready" arrives, so a command sent right after it (before
  // the re-render) goes straight to the frame instead of into a queue that is already flushed.
  const live = useRef(false);
  const pending = useRef(new Map<number, (data?: unknown) => void>());
  const queue = useRef<Record<string, unknown>[]>([]);
  const onEventRef = useRef(onEvent);
  onEventRef.current = onEvent;

  useEffect(() => {
    if (near || !box.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "600px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, [near]);

  // A different OS is a different sample config: reload the frame.
  const qs = new URLSearchParams({ os, ...query }).toString();
  useEffect(() => {
    live.current = false;
    setReady(false);
  }, [qs]);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || !e.data?.ndSandbox) return;
      const m = e.data as SandboxEvent;
      if ((m.kd === "done" || m.kd === "error") && pending.current.has(m.token)) {
        pending.current.get(m.token)!(m.data);
        pending.current.delete(m.token);
      }
      // Listeners first: whatever they send on "ready" joins the queue flushed just below.
      onEventRef.current?.(m);
      if (m.kd === "ready") {
        live.current = true;
        setReady(true);
        for (const c of queue.current.splice(0)) frame.current?.contentWindow?.postMessage(c, "*");
      }
    };
    addEventListener("message", onMessage);
    return () => removeEventListener("message", onMessage);
  }, []);

  useImperativeHandle(ref, () => ({
    post: (cmd) => {
      if (live.current) frame.current?.contentWindow?.postMessage({ ndHost: true, token: 0, ...cmd }, "*");
    },
    send: (cmd) =>
      new Promise<unknown>((resolve) => {
        const token = ++tokens;
        pending.current.set(token, resolve);
        const msg = { ndHost: true, token, ...cmd };
        if (live.current) frame.current?.contentWindow?.postMessage(msg, "*");
        else queue.current.push(msg);
      }),
  }), []);

  return (
    <div ref={box} className={`relative overflow-hidden ${className}`}>
      {plate && near && (
        <iframe
          key={`${plate}-${os}`}
          src={`/plates/index.html?plate=${plate}&os=${os}`}
          title=""
          aria-hidden
          tabIndex={-1}
          className="pointer-events-none absolute inset-0 size-full border-0"
        />
      )}
      {near && (
        <iframe
          ref={frame}
          key={qs}
          src={`/sandbox/${kind}.html?${qs}`}
          title={title}
          className={`absolute inset-0 size-full border-0 bg-transparent transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
          // The page is dark; the overlay document is light. A mismatch makes browsers paint the frame
          // opaque, so the frame element states light too.
          style={{ colorScheme: "light" }}
        />
      )}
      {near && !ready && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <KnobLoader size={56} label="Loading the live demo" />
        </div>
      )}
      {children}
    </div>
  );
});
