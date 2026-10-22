import Link from "next/link";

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
import { coverForSlug, ProjectCard } from "./project/project-card";

/* ─────────────────────────────────────────────────────────
   Homepage sections — rebuilt in the "thin-outlined on near-black"
   language (see globals.css .card-outline / .pill-btn / .chip).
   Big section headings sit BARE on the near-black backdrop; content
   lives inside outlined panels. Muted text only ever appears inside
   an outlined surface (contrast rule).

   Export stability: BigCta is consumed by the subpages and
   ServicesHome by the homepage — both keep their names. The older
   TrustStrip / WorkHome / ProcessHome / PricingHome / AboutHome
   exports are kept (restyled) so nothing that imported them breaks.
   ───────────────────────────────────────────────────────── */

/* ── shared big heading — bare on the backdrop, no panel ────
   font-display semibold, clamp ~2.2–3.2rem, text-fg. Optional
   two-line array renders as stacked lines. */
function BigHeading({
  lines,
  id,
  className = "",
}: {
  lines: string | readonly string[];
  id?: string;
  className?: string;
}) {
  const arr = typeof lines === "string" ? [lines] : lines;
  return (
    <h2
      id={id}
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
        {/* Phone: an in-flow illustration sits above the card, right-aligned
            and inset from the edge. The negative bottom margin pulls the
            card up over its lower half — the card-outline's translucent
            backdrop paints over the cutoff waist and hides it. Only shown
            below the sm breakpoint; the sm+ version below takes over there. */}
        <img
          src="/illustrations/andrew.webp"
          alt="Illustrated portrait of Andrew holding his dog"
          width={640}
          height={1050}
          loading="lazy"
          className="pointer-events-none ml-auto -mb-14 mr-6 w-24 [filter:drop-shadow(0_10px_24px_rgba(0,0,0,0.45))] sm:hidden"
        />
        <div className="card-outline px-6 py-8 md:px-10 md:py-10">
          {/* sm+: the illustration floats inside the card so the text
              column wraps around it at any width, instead of running
              underneath a separately-positioned image. Negative top/right
              margins pull it up and out to recreate the "hanging over the
              top-right border" look without absolute positioning; ml/mb
              keep wrapped text from touching it. */}
          <img
            src="/illustrations/andrew.webp"
            alt="Illustrated portrait of Andrew holding his dog"
            width={640}
            height={1050}
            loading="lazy"
            className="pointer-events-none float-right hidden -mt-32 -mr-4 mb-2 ml-4 w-32 [filter:drop-shadow(0_10px_24px_rgba(0,0,0,0.45))] sm:block md:-mt-36 md:w-36"
          />
          <div className="max-w-xl space-y-4 text-[15px] leading-relaxed text-body md:text-base">
            {HOME.intro.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   3 · WORK GRID — heading + SEE ALL pill, then six image cards
   (3×2 desktop, 1-col mobile), drawn by the shared ProjectCard.
   Sourced from HOME_WORK; each card's cover screenshot comes from
   the matching PROJECTS entry (HOME_WORK id === project slug).
   ═══════════════════════════════════════════════════════════ */
export function WorkGrid() {
  return (
    <section aria-labelledby="work-grid-home" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <BigHeading id="work-grid-home" lines={HOME.work.heading} className="max-w-2xl" />
          <Link href="/work" className="pill-btn no-underline">
            {HOME.work.cta}
            <span aria-hidden="true">{"->"}</span>
          </Link>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {HOME_WORK.map((item, i) => (
          <Reveal key={item.id} delay={(i % 3) * 80}>
            <ProjectCard
              href={item.href}
              title={item.title}
              tags={item.tags}
              art={item.art}
              cover={coverForSlug(item.id)}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   4 · SERVICES LIST (home) — bare heading + CONTACT pill, then one
   outlined panel holding the four SERVICES as hairline-divided rows:
   name, one-line description, and a "More" link. A plain list, not
   four look-alike icon cards. (Name kept for import stability.)
   ═══════════════════════════════════════════════════════════ */
export function ServicesHome() {
  return (
    <section aria-labelledby="services-home" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <BigHeading id="services-home" lines={HOME.services.heading} />
          <Link href="/contact" className="pill-btn no-underline">
            {HOME.services.cta}
            <span aria-hidden="true">{"->"}</span>
          </Link>
        </div>
        <ul className="card-outline mt-12 divide-y divide-line">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group grid gap-2 px-6 py-6 no-underline md:grid-cols-[minmax(0,16rem)_1fr_auto] md:items-baseline md:gap-8 md:px-9 md:py-7"
              >
                <h3 className="font-display text-lg font-semibold text-fg group-hover:text-accent md:text-xl">
                  {s.nav}
                </h3>
                <p className="max-w-prose text-[15px] leading-relaxed text-body">{s.short}</p>
                <span className="text-sm font-medium text-accent underline decoration-2 underline-offset-4 group-hover:text-accent-strong">
                  More<span className="sr-only"> about {s.nav.toLowerCase()}</span>{" "}
                  <span aria-hidden="true">{"->"}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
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
            <h2 id="pricing-home" className="font-display text-2xl font-semibold text-fg md:text-[1.75rem]">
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
   6 · BIG CTA (all pages but /contact) — bare display heading over
   the near-black backdrop, a solid pill as the loudest CTA. Each page
   passes its own closer from CLOSERS so pages don't all end on the
   same line.
   ═══════════════════════════════════════════════════════════ */
export function BigCta({ closer }: { closer: { heading: string; blurb: string } }) {
  return (
    <section>
      <div className="mx-auto max-w-3xl px-5 py-24 text-center md:px-8 md:py-32">
        <Reveal>
          <BigHeading lines={closer.heading} className="mx-auto max-w-2xl text-balance" />
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-body">{closer.blurb}</p>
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
