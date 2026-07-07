import Link from "next/link";
import type { ReactNode } from "react";

import {
  ABOUT,
  HOME,
  HOME_WORK,
  PRICING,
  PROCESS,
  SERVICES,
  SITE,
  TRUST_ROW,
} from "~/content";
import { Reveal } from "./reveal";

/* ─────────────────────────────────────────────────────────
   Homepage sections — rebuilt in the "thin-outlined on near-black"
   language (see globals.css .card-outline / .pill-btn / .chip).
   Big section headings sit BARE on the near-black backdrop; content
   lives inside outlined panels. Muted text only ever appears inside
   an outlined surface (contrast rule).

   Export stability: BigCta is consumed by six subpages
   (contact/about/services/work/pricing/services[slug]) and
   ServicesHome by the homepage — both keep their names. The older
   TrustStrip / WorkHome / ProcessHome / PricingHome / AboutHome
   exports are kept (restyled) so nothing that imported them breaks.
   ───────────────────────────────────────────────────────── */

/* ── shared big heading — bare on the backdrop, no panel ────
   font-display semibold, clamp ~2.2–3.2rem, text-fg. Optional
   two-line array renders as stacked lines. */
function BigHeading({ lines, className = "" }: { lines: string | readonly string[]; className?: string }) {
  const arr = typeof lines === "string" ? [lines] : lines;
  return (
    <h2
      className={`font-display font-semibold text-fg [font-size:clamp(2.2rem,5vw,3.2rem)] leading-[1.08] ${className}`}
    >
      {arr.map((l, i) => (
        <span key={i} className="block">
          {l}
        </span>
      ))}
    </h2>
  );
}

/* ── shared heading used by legacy subpage sections ─────────
   Kept from the old sections module: a question-shaped title + an
   optional frosted blurb. Left intact so any subpage importing it
   keeps working. */
export function SectionHeading({
  no,
  title,
  blurb,
}: {
  no?: string;
  title: string;
  blurb?: string;
}) {
  return (
    <Reveal>
      {no && <p className="eyebrow">{no}</p>}
      <h2 className={`font-display max-w-2xl text-3xl font-semibold text-fg md:text-[2.6rem] md:leading-tight ${no ? "mt-2" : ""}`}>
        {title}
      </h2>
      {blurb && (
        <p className="frosted mt-4 inline-block max-w-xl rounded-xl px-4 py-3 leading-relaxed text-body">
          {blurb}
        </p>
      )}
    </Reveal>
  );
}

/* ═══════════════════════════════════════════════════════════
   1 · INTRO CARD — a single outlined panel, two short paragraphs,
   with the illustrated portrait of Andrew (transparent-cutout webp,
   /illustrations/andrew.webp — same character as the hero video)
   perched on the top-right corner, overlapping the border. The
   section carries id="intro" (set by the page) as the hero scroll
   target.
   ═══════════════════════════════════════════════════════════ */
export function IntroCard() {
  return (
    <div className="mx-auto max-w-3xl px-5 md:px-8">
      <Reveal>
        {/* relative wrapper so the portrait can overlap the top-right
            border; pt gives the illustration room to hang over. */}
        <div className="relative">
          {/* illustrated portrait — sits on the top-right edge,
              overlapping the card border, bottom edge flush with the
              card's top padding so the cutoff waist is hidden behind
              the panel. Hidden on the narrowest phones where it would
              crowd the text. */}
          <img
            src="/illustrations/andrew.webp"
            alt="Illustrated portrait of Andrew holding his dog"
            width={640}
            height={1050}
            loading="lazy"
            className="pointer-events-none absolute -top-24 right-2 z-10 hidden w-32 [filter:drop-shadow(0_10px_24px_rgba(0,0,0,0.45))] sm:block md:right-6 md:w-36"
          />
          <div className="card-outline px-6 py-8 md:px-10 md:py-10">
            <div className="max-w-xl space-y-4 text-[15px] leading-relaxed text-body md:text-base">
              {HOME.intro.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   2 · STATEMENT BAND — big bare heading + a logo-wall-rhythm row of
   trust facts (big short value, tiny mono label under each).
   ═══════════════════════════════════════════════════════════ */
export function StatementBand() {
  return (
    <section aria-labelledby="statement-home" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <BigHeading lines={HOME.statement.heading} className="max-w-3xl" />
      </Reveal>
      <Reveal delay={90}>
        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {HOME.statement.facts.map((f) => (
            <div key={f.label} className="border-t border-line-strong pt-4">
              <dd className="font-display text-2xl font-semibold text-fg md:text-3xl">{f.value}</dd>
              <dt className="mt-1 font-mono text-[11px] tracking-[0.12em] text-muted-2 uppercase">
                {f.label}
              </dt>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   3 · WORK GRID — heading + SEE ALL pill, then six image cards
   (3×2 desktop, 1-col mobile). Each card is a real link with a
   gradient placeholder art, 1–2 chip-on-image tags, bold title over
   a bottom gradient. Sourced from HOME_WORK (real client + concepts,
   padded with clearly-marked placeholders).
   ═══════════════════════════════════════════════════════════ */
export function WorkGrid() {
  return (
    <section aria-labelledby="work-grid-home" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <BigHeading lines={HOME.work.heading} className="max-w-2xl" />
          <Link href="/work" className="pill-btn no-underline">
            {HOME.work.cta}
            <span aria-hidden="true">{"->"}</span>
          </Link>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {HOME_WORK.map((item, i) => (
          <Reveal key={item.id} delay={(i % 3) * 80}>
            <Link
              href={item.href}
              className="card-outline card-outline-hover group block overflow-hidden no-underline"
            >
              {/* art — gradient placeholder, 4:3, with tags + title over
                  a bottom scrim. Decorative; the title carries meaning. */}
              <div
                className="relative aspect-[4/3] w-full"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${item.art[0]}, ${item.art[1]})`,
                }}
                aria-hidden="true"
              >
                {/* tags top-left */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <span key={t} className="chip chip-on-image">
                      {t}
                    </span>
                  ))}
                </div>
                {/* bottom gradient for title legibility */}
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 to-transparent" />
                {/* title bottom-left */}
                <h3 className="absolute bottom-3 left-4 right-4 font-display text-lg font-semibold text-fg group-hover:text-accent md:text-xl">
                  {item.title}
                </h3>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── small circular-outlined line icons (20px grid, currentColor,
   hairline). One per service, keyed by slug. ─────────────────── */
function ServiceIcon({ slug }: { slug: string }) {
  const common = {
    viewBox: "0 0 20 20",
    width: 20,
    height: 20,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const paths: Record<string, ReactNode> = {
    /* new website — a browser window */
    "new-website": (
      <>
        <rect x="3" y="4" width="14" height="12" rx="1.5" />
        <path d="M3 7.5h14" />
        <path d="M5.5 5.9h.01M7.4 5.9h.01" />
      </>
    ),
    /* get online — a globe */
    "get-online": (
      <>
        <circle cx="10" cy="10" r="7" />
        <path d="M3 10h14M10 3c2 2.2 2 11.8 0 14M10 3c-2 2.2-2 11.8 0 14" />
      </>
    ),
    /* get found — a magnifier over a pin */
    "get-found": (
      <>
        <circle cx="8.5" cy="8.5" r="4.5" />
        <path d="M12 12l4 4" />
      </>
    ),
    /* care plan — a shield with a check */
    "care-plan": (
      <>
        <path d="M10 3l6 2v4.5c0 4-2.6 6.2-6 7.5-3.4-1.3-6-3.5-6-7.5V5z" />
        <path d="M7.5 10l1.8 1.8L13 8" />
      </>
    ),
  };
  return (
    <svg {...common} aria-hidden="true">
      {paths[slug] ?? null}
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   4 · SERVICES COLUMNS (home) — two-line bold heading + CONTACT
   pill, then four outlined columns from SERVICES with a circular
   line icon, bold name, and muted blurb. (Restyled ServicesHome —
   name kept for import stability; homepage uses it here.)
   ═══════════════════════════════════════════════════════════ */
export function ServicesHome() {
  return (
    <section aria-labelledby="services-home" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <BigHeading lines={HOME.services.heading} className="max-w-3xl" />
          <Link href="/contact" className="pill-btn no-underline">
            {HOME.services.cta}
            <span aria-hidden="true">{"->"}</span>
          </Link>
        </div>
      </Reveal>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 4) * 70}>
            <Link
              href={`/services/${s.slug}`}
              className="card-outline card-outline-hover group flex h-full flex-col p-6 no-underline md:p-7"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-accent transition-colors group-hover:border-accent">
                <ServiceIcon slug={s.slug} />
              </span>
              <h3 className="font-display mt-5 text-lg font-semibold text-fg group-hover:text-accent md:text-xl">
                {s.nav}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-body">{s.short}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   5 · PRICING STRIP (home) — one slim outlined row-card: heading +
   published starting-at figures + pill to /pricing. Compact.
   ═══════════════════════════════════════════════════════════ */
export function PricingStrip() {
  const starter = PRICING.tiers[0];
  const full = PRICING.tiers[1];
  return (
    <section aria-labelledby="pricing-home" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
      <Reveal>
        <div className="card-outline flex flex-col gap-8 p-7 md:flex-row md:items-center md:justify-between md:p-9">
          <div className="max-w-md">
            <h2 className="font-display text-2xl font-semibold text-fg md:text-[1.75rem]">
              {HOME.pricing.heading}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-body">{HOME.pricing.blurb}</p>
          </div>
          <div className="flex flex-wrap items-end gap-8">
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] text-muted-2 uppercase">
                {starter.name}
              </p>
              <p className="font-display text-2xl font-semibold text-fg">
                from {starter.priceFrom}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] text-muted-2 uppercase">
                {full.name}
              </p>
              <p className="font-display text-2xl font-semibold text-fg">from {full.priceFrom}</p>
            </div>
            <Link href="/pricing" className="pill-btn no-underline">
              {HOME.pricing.cta}
              <span aria-hidden="true">{"->"}</span>
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   6 · BIG CTA (all pages) — restyled to the outlined language.
   Bare friendly display heading over the near-black backdrop, with
   a solid pill as the loudest CTA. Name + shape kept: six subpages
   import this.
   ═══════════════════════════════════════════════════════════ */
export function BigCta() {
  return (
    <section>
      <div className="mx-auto max-w-3xl px-5 py-24 text-center md:px-8 md:py-32">
        <Reveal>
          <BigHeading lines={HOME.cta.heading} className="mx-auto max-w-2xl" />
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-body">{HOME.cta.blurb}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact" className="pill-btn-solid pill-btn no-underline">
              {HOME.cta.cta}
              <span aria-hidden="true">{"->"}</span>
            </Link>
            <a href={SITE.phoneHref} className="pill-btn no-underline">
              {SITE.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   LEGACY EXPORTS — kept (restyled to the outlined language) so any
   surface that imported them keeps working. The rebuilt homepage
   does not use these, but they remain valid, on-brand sections.
   ═══════════════════════════════════════════════════════════ */

/* ── trust strip — three outlined chips ─────────────────────── */
export function TrustStrip() {
  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <Reveal>
        <ul className="flex flex-wrap justify-center gap-3">
          {TRUST_ROW.map((t) => (
            <li key={t.label} className="card-outline px-5 py-3 text-center">
              <p className="font-mono text-[11px] tracking-[0.16em] text-muted-2 uppercase">{t.label}</p>
              <p className="mt-1 text-sm text-fg">{t.value}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

/* ── process — four steps in one outlined panel ─────────────── */
export function ProcessHome() {
  return (
    <section aria-labelledby="process-home" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        title="How does this work?"
        blurb="The same four steps every time. You always know where we are and what happens next."
      />
      <div className="card-outline mt-12 p-7 md:p-10">
        <ol className="grid gap-8 md:grid-cols-4">
          {PROCESS.map((s, i) => (
            <li key={s.num} className="h-full">
              <Reveal delay={i * 70}>
                <p className="font-sans text-sm font-medium tracking-[0.16em] text-accent">
                  {s.num} <span className="text-muted-2">//</span>
                </p>
                <h3 className="font-display mt-2 text-lg font-semibold text-fg">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-body">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── pricing teaser (legacy two-column) ─────────────────────── */
export function PricingHome() {
  const featured = PRICING.tiers.find((t) => t.featured)!;
  return (
    <section aria-labelledby="pricing-home-legacy" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <SectionHeading title="What does it cost?" blurb={PRICING.intro} />
        <Reveal delay={100}>
          <div className="card-outline relative p-8">
            <div className="flex items-baseline justify-between border-b border-line pb-3">
              <p className="font-medium text-fg">{featured.name}</p>
              <p className="font-sans text-2xl font-bold text-accent">{featured.price}</p>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-body">{featured.blurb}</p>
            <div className="mt-6 flex items-baseline justify-between border-b border-line pb-3">
              <p className="font-medium text-fg">{PRICING.care.name}</p>
              <p className="font-sans text-lg font-bold text-accent">
                {PRICING.care.price}
                <span className="text-sm font-medium text-muted-2">/mo</span>
              </p>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-body">{PRICING.care.blurb}</p>
            <Link href="/pricing" className="btn btn-primary mt-7 w-full">
              See all pricing
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── about teaser — outlined ────────────────────────────────── */
export function AboutHome() {
  return (
    <section aria-labelledby="about-home" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <SectionHeading title="Who am I working with?" />
      <Reveal delay={100} className="mt-10">
        <div className="card-outline max-w-3xl space-y-5 p-7 leading-relaxed text-body md:p-9">
          <p>{ABOUT.paragraphs[0]}</p>
          <p>{ABOUT.paragraphs[2]}</p>
          <p>
            <Link href="/about" className="font-medium text-accent underline decoration-2 underline-offset-4 hover:text-accent-strong">
              More about me and how I work {"->"}
            </Link>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
