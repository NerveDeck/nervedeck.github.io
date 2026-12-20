import { Closing } from "@/components/sections/closing";
import { OverlayStory } from "@/components/sections/overlay-story";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Integrations } from "@/components/sections/integrations";
import { Native } from "@/components/sections/native";
import { Playground } from "@/components/sections/playground";
import { Pricing } from "@/components/sections/pricing";
import { RemoteModes } from "@/components/sections/remote-modes";
import { StickyDownload } from "@/components/site/sticky-download";
import { SectionRail, type RailStop } from "@/components/site/section-rail";
import { PhoneThemesProvider } from "@/components/phone/screens";
import { BUILTIN_THEMES, listPhoneThemes, listThemes, type PhoneSpec, type ThemeInfo } from "@/lib/registry";

/** The sections, for the timeline on wide screens: each stop scrolls to its section here. */
const SECTIONS: RailStop[] = [
  { id: "top", label: "Overview" },
  { id: "overlay", label: "The overlay" },
  { id: "remote", label: "The remote" },
  { id: "try", label: "Themes" },
  { id: "plugins", label: "Plugins" },
  { id: "desktop", label: "Native" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "Questions" },
  { id: "download", label: "Download" },
];

// Themes and their phone looks are read from the registry on every visit (cached a few minutes).
export const dynamic = "force-static";

// The story: open the overlay, drive it from your phone (the deck, then every other mode, one section), make it
// yours, plug in your apps, at home on your desktop, one price, then questions and the last door.
// A download is in the first screen and, after it, in the pill at the bottom.
export default async function Home() {
  let themes: ThemeInfo[] = BUILTIN_THEMES;
  let phones: Record<string, PhoneSpec> = {};
  try {
    [themes, phones] = await Promise.all([listThemes(), listPhoneThemes()]);
  } catch (err) {
    console.error("theme catalog query failed", err);
  }
  return (
    <PhoneThemesProvider themes={phones}>
      <Hero />
      <OverlayStory />
      <RemoteModes />
      <Playground themes={themes} />
      <Integrations />
      <Native />
      <Pricing />
      <Faq />
      <Closing />
      <StickyDownload />
      <SectionRail stops={SECTIONS} />
    </PhoneThemesProvider>
  );
}
