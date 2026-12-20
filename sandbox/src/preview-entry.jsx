// A registry profile drawn as the app's Get Profiles card draws it (NerveDeck/app/src/overlay/config/
// ProfileGallery.jsx `ProfileCard`): the editor's own read-only renderers, RingPreview for an overlay
// and GridPreview for a deck, on the card's colour wash. The page sends the profile JSON it
// fetched from the registry: { cmd: "preview", kind: "overlay" | "deck", id, profile }.
//
// URL: preview.html?appearance=dark|light
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { RingPreview } from "@/overlay/config/RingCanvas";
import { GridPreview } from "@/deck/config/GridCanvas";
import { profileColor } from "@/lib/kinds";
import "./preview.css";

const post = (msg) => parent !== window && parent.postMessage({ ndSandbox: true, ...msg }, "*");

function Preview() {
  const [entry, setEntry] = useState(null);
  useEffect(() => {
    const on = (e) => {
      const m = e.data;
      if (!m?.ndHost || m.cmd !== "preview") return;
      setEntry({ kind: m.kind, id: m.id, profile: m.profile });
      post({ kd: "done", cmd: m.cmd, token: m.token });
    };
    addEventListener("message", on);
    post({ kd: "ready" });
    return () => removeEventListener("message", on);
  }, []);
  if (!entry) return null;
  const color = profileColor({ id: entry.id });
  return (
    <div className="size-full" style={{ background: `radial-gradient(120% 120% at 50% 0%, color-mix(in oklab, ${color} 26%, var(--muted)), var(--muted) 70%)` }}>
      {entry.kind === "deck" ? <GridPreview profile={entry.profile} className="size-full" /> : <RingPreview profile={entry.profile} className="size-full" />}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Preview />);
