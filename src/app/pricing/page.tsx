import { type Metadata } from "next";
import Link from "next/link";

import { FAQ_GENERAL, PAGE_ART, PAGE_STAGE_IMAGE, PRICING, SITE } from "~/content";
import { breadcrumbs, faqPage, offerCatalog } from "~/lib/schema";
import { CountUp } from "../_components/count-up";
import { BigCta } from "../_components/sections";
import { JsonLd } from "../_components/json-ld";
import { Reveal } from "../_components/reveal";
import { PageStage } from "../_components/page-stage";
import { AffordabilityBlock } from "../_components/affordability";
import { ProofSection } from "../_components/proof";

/* "$1,900" -> animated count-up; "Let's talk" -> plain text */
function Price({ price, className }: { price: string; className: string }) {
  const n = /^\$[\d,]+$/.test(price)
    ? Number(price.replace(/[$,]/g, ""))
    : null;
  if (n === null) return <span className={className}>{price}</span>;
  return <CountUp value={n} className={className} />;
}

export const metadata: Metadata = {
  title: "Website Pricing — Honest Ranges, Published Up Front",
  description:
    "Websites from $900–$3,500, care plans at $95/month, no contracts. Payment plans and a community rate if money's tight — the written quote is flat and final.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageStage
        art={PAGE_ART.pricing.art}
        motif={PAGE_ART.pricing.motif}
        image={PAGE_STAGE_IMAGE.pricing}
      />
      <div className="over-scene">
        <JsonLd
          data={[
            faqPage(FAQ_GENERAL),
            offerCatalog(),
            breadcrumbs([
              { name: "Home", url: SITE.url },
              { name: "Pricing", url: `${SITE.url}/pricing` },
            ]),
          ]}
        />
        <div className="grain">
          <div className="mx-auto max-w-6xl px-5 pt-32 pb-16 md:px-8 md:pt-40 md:pb-20">
            <h1 className="font-display max-w-2xl text-4xl font-semibold text-fg md:text-5xl">
              How much does a small business website cost?
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">
              {PRICING.intro}
            </p>

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {PRICING.tiers.map((t, i) => (
                <Reveal key={t.name} delay={i * 80}>
                <div
                  className={`card relative flex h-full flex-col p-8 ${
                    t.featured ? "border-2 border-accent" : ""
                  }`}
                >
                  {t.featured && (
                    <span className="eyebrow absolute -top-3.5 left-6 bg-surface px-2">
                      Most popular
                    </span>
                  )}
                  <h2 className="font-display text-xl font-semibold text-fg">{t.name}</h2>
                  <p className="mt-3">
                    <Price
                      price={t.priceFrom}
                      className="font-mono text-3xl font-medium text-accent"
                    />
                  </p>
                  <p className="mt-1 font-mono text-sm text-muted-2">
                    {t.range === "Let's talk" ? t.per : `${t.range} typical · ${t.per}`}
                  </p>
                  <p className="mt-4 leading-relaxed text-body">{t.blurb}</p>
                  <ul className="mt-6 flex-1 space-y-2 text-[15px] text-body">
                    {t.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className="text-accent" aria-hidden="true">
                          ✓
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`mt-8 w-full ${t.featured ? "btn btn-primary" : "btn btn-ghost"}`}
                  >
                    {t.cta}
                  </Link>
                </div>
                </Reveal>
              ))}
            </div>

            {/* care plan band */}
            <Reveal>
              <div className="card mt-10 flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-display text-xl font-semibold text-fg">
                      {PRICING.care.name}
                    </h2>
                    <span className="inline-flex items-center rounded-full border border-line px-2.5 py-1 font-sans text-[11px] font-medium tracking-wide text-muted-2 uppercase">
                      No contract
                    </span>
                  </div>
                  <p className="mt-2 max-w-2xl leading-relaxed text-body">
                    {PRICING.care.blurb}
                  </p>
                </div>
                <div className="text-left md:text-right">
                  <p className="font-mono text-4xl font-medium text-accent">
                    <Price price={PRICING.care.price} className="" />
                    <span className="text-base font-medium text-muted-2">/mo</span>
                  </p>
                  <Link href="/contact" className="btn btn-primary mt-4">
                    Add care plan
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* the promise */}
            <Reveal>
              <div className="mt-12 max-w-2xl border-l-4 border-accent pl-6">
                <p className="text-lg leading-relaxed text-fg">
                  <strong>How paying works:</strong> {PRICING.deposit}
                </p>
                {/* Contrast fix: this border-l-4 callout has no card fill
                    (by design — a quote-style accent rule, not a panel),
                    so its text-muted-2 line sat bare over the stage. This
                    block sits well past the top band and past the 60svh
                    point where .hero-scrim is fully seated on any real
                    scroll, but the design invariant forbids muted text
                    bare over the scene regardless of scroll position —
                    switched to text-body (11.05:1 opaque) rather than
                    adding a full card, which would clash with the
                    intentional bare accent-rule styling here. */}
                <p className="mt-3 font-mono text-sm text-body">
                  Questions about a number? Call me: {SITE.phone}. I&apos;ll give you
                  a straight answer.
                </p>
              </div>
            </Reveal>

            <AffordabilityBlock />

            {/* FAQ */}
            <div className="mt-20 max-w-2xl">
              <h2 className="font-display text-2xl font-semibold text-fg md:text-3xl">
                Frequently asked
              </h2>
              <div className="mt-6 space-y-3">
                {FAQ_GENERAL.map((f) => (
                  <details key={f.q} className="card p-6">
                    <summary className="cursor-pointer font-medium text-fg">{f.q}</summary>
                    <p className="mt-3 leading-relaxed text-body">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>

            <div className="mt-20 max-w-3xl">
              <ProofSection />
            </div>
          </div>
        </div>
        <BigCta />
      </div>
    </>
  );
}
