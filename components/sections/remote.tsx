"use client";

// The remote: the deck, told by scroll (DeckStory: the editor and the devices on video), then a
// few facts about the phone app. The phone app is a deck and nothing else.
import { useRef } from "react";
import { Reveal } from "@/components/site/reveal";
import { DeckStory } from "@/components/sections/deck-story";

const FACTS = [
  { title: "Your deck, on your phone.", body: "The NerveDeck phone app shows the deck you laid out on your computer, on any phone or tablet, in your theme." },
  { title: "One app, every computer.", body: "Pair the phone with each computer once, then switch between them in the app." },
  { title: "Straight to your PC.", body: "Phone and computer talk directly on your Wi-Fi, encrypted, and only once you've approved the phone." },
];

export function Remote() {
  const deckTrack = useRef<HTMLDivElement>(null);
  return (
    <section id="remote" className="cinema bg-bg">
      <div className="mx-auto max-w-[1080px] px-5 pt-28 text-center sm:pt-36">
        <Reveal>
          <p className="t-eyebrow">The remote</p>
          <h2 className="t-headline mt-2">Your deck, in your hand.</h2>
          <p className="t-lead mx-auto mt-5 max-w-[700px]">
            The NerveDeck phone app puts your deck of buttons on any phone or tablet on your Wi-Fi. Keep scrolling.
          </p>
        </Reveal>
      </div>

      <DeckStory track={deckTrack} />

      <div className="mx-auto grid max-w-[1080px] gap-10 px-5 pt-16 pb-28 sm:grid-cols-3 sm:pb-36">
        {FACTS.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.08}>
            <h3 className="text-[21px] font-semibold tracking-tight">{f.title}</h3>
            <p className="mt-2 text-[16px] text-ink-2">{f.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
