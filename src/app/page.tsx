import { HeroScene } from "./_components/hero-scene/hero-scene";
import {
  BigCta,
  IntroCard,
  PricingStrip,
  ServicesHome,
  StatementBand,
  WorkGrid,
} from "./_components/sections";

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
        {/* 2 · statement band — bold heading + trust facts row */}
        <StatementBand />
        {/* 3 · work grid — six image cards */}
        <WorkGrid />
        {/* 4 · services columns — four outlined columns */}
        <ServicesHome />
        {/* 5 · pricing strip — slim published-prices row */}
        <PricingStrip />
        {/* 6 · final CTA */}
        <BigCta />
      </div>
    </>
  );
}
