import NerveDeckIcon, { type NerveDeckIconState } from "@/lib/nervedeck-icon.mjs";

/**
 * The NerveDeck icon as a loading indicator. From 40 px up it is the full icon, light or dark with
 * the visitor's system; below that it is the one-colour glyph in the current text colour.
 * The artwork and its keyframes come from lib/nervedeck-icon.mjs.
 */
export function KnobLoader({ size = 16, state = "loading", label, className = "" }: { size?: number; state?: NerveDeckIconState; label?: string; className?: string }) {
  const html = NerveDeckIcon.loader(size, { state, embedCss: true, id: `kdl${size}`, label: "" });
  return (
    <span
      role={label ? "status" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-flex shrink-0 align-middle ${className}`}
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
