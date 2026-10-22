import { HeroScene } from "./_components/hero-scene/hero-scene";
import { CLOSERS } from "~/content";
import {
  BigCta,
  IntroCard,
  PricingStrip,
  ServicesHome,
  WorkGrid,
} from "./_components/sections";
import { WhyAlvarezTeaser } from "./_components/why-alvarez";

export default function HomePage() {
  return (
    <>
      <HeroScene />
      {/* Everything below the hero scrolls over the fixed scene, which
         composites to near-black once scrolled. `.over-scene` lifts this
         whole stack into its own stacking context above the fixed -1
         stage. Big headings sit bare on that backdrop; content lives in
         outlined panels (the .card-outline language). */}
      <div className="over-scene">
        {/* 1 · intro card — the hero's scroll cue lands here (#intro). */}
        <section id="intro" aria-label="Introduction" className="scroll-mt-24 pt-24 md:pt-32">
          <IntroCard />
        </section>
        {/* 2 · the name story — Elvira & Bernard, linking to /about */}
        <section aria-label="Why the name Alvarez" className="mx-auto max-w-3xl px-5 pt-16 md:px-8 md:pt-20">
          <WhyAlvarezTeaser />
        </section>
        {/* 3 · work grid — six image cards */}
        <WorkGrid />
        {/* 4 · services — one outlined panel, four plain rows */}
        <ServicesHome />
        {/* 5 · pricing strip — slim published-prices row */}
        <PricingStrip />
        {/* 6 · final CTA */}
        <BigCta closer={CLOSERS.home} />
      </div>
    </>
  );
}
