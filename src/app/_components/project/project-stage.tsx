import Link from "next/link";

import type { Project } from "~/content";
import { HeroScrollDriver } from "../hero-scene/hero-scroll-driver";
import { StageArt } from "../page-stage";

/* ─────────────────────────────────────────────────────────
   ProjectStage — SERVER component. The per-project hero for
   /work/[slug], reusing the site's existing scroll-blur mechanic
   (.hero-stage / .hero-blur-clone / .hero-scrim / .over-scene —
   see globals.css) exactly as HeroScene and PageStage do, but with
   the project's own art-directed gradient instead of the homepage's
   illustrated scene, and its own 100svh viewport + facts panel
   layered on top (PageStage renders backdrop only, no flow section).

   The gradient-art recipe itself (StageArt) now lives in
   page-stage.tsx as the ONE shared implementation — PageStage (used
   by every other subpage) and this file both render it, so there is
   a single place that defines "layered radials + hairline motif".

   Structure (mirrors hero-scene.tsx's two-part shape):
     1. <div class="hero-stage grain">  -- fixed, z:-1
          · sharp art layer — StageArt, built from the project's
            `art` tuple
          · bottom-left corner scrim (copied pattern from
            hero-scene.tsx) for legibility over bright project art
          · <div class="hero-blur-clone"> — a second copy of the
            same art (CSS class carries the blur/dim filter)
          · <div class="hero-scrim" />
        <HeroScrollDriver /> mounts here (client island, no-op on the
        native scroll-linked-animation path).
     2. <section class="hero-viewport">  -- normal flow, 100svh
          bottom-left: chip row, h1, summary, facts panel, CTA pills.
   ───────────────────────────────────────────────────────── */

export function ProjectStage({ project }: { project: Project }) {
  return (
    <div data-hero-root>
      {/* ── fixed backdrop stage (z-index -1) ── */}
      <div className="hero-stage grain" aria-hidden="true">
        {/* sharp art layer */}
        <StageArt art={project.art} />

        {/* bottom-left corner scrim — same gradient pattern used in
            hero-scene.tsx, giving the bottom-left text block a
            legibility floor over bright/undimmed project art at
            scroll 0. Sits above the sharp art, below the blur clone,
            so it recedes naturally once the blur/scrim take over. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            zIndex: 1,
            background:
              "radial-gradient(120% 120% at 0% 100%, rgba(18,17,26,0.82) 0%, rgba(18,17,26,0.45) 40%, transparent 68%)",
          }}
        />

        {/* blurred/dimmed clone — fades in on scroll via .hero-blur-clone */}
        <div className="hero-blur-clone">
          <StageArt art={project.art} />
        </div>

        {/* dark scrim — fades in on scroll */}
        <div className="hero-scrim" />
      </div>

      {/* ── normal-flow viewport: one screen tall, holding the
             bottom-left content block over the sharp art at scroll 0 ── */}
      <section aria-label={`${project.title} — project overview`} className="hero-viewport">
        <div className="absolute inset-0 z-10 flex items-end">
          <div className="mx-auto w-full max-w-6xl px-5 pb-16 md:px-8 md:pb-20">
            {/* chip row */}
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((t) => (
                <span key={t} className="chip chip-on-image">
                  {t}
                </span>
              ))}
            </div>

            {/* title */}
            <h1 className="font-display mt-3 max-w-2xl text-3xl font-semibold text-fg [text-shadow:0_2px_24px_rgba(18,17,26,0.8)] md:text-5xl">
              {project.title}
            </h1>

            {/* summary */}
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-body [text-shadow:0_2px_16px_rgba(18,17,26,0.9)]">
              {project.summary}
            </p>

            {/* facts panel — inside .card-outline so muted/body text
                sits on a guaranteed-contrast fill rather than bare
                over the (possibly bright) project art */}
            <dl className="card-outline mt-6 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-4 px-5 py-5 sm:grid-cols-3 md:px-6 md:py-6">
              {project.facts.map((f) => (
                <div key={f.k}>
                  <dt className="font-display font-semibold text-[10px] tracking-[0.08em] text-muted-2 uppercase">
                    {f.k}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-fg">{f.v}</dd>
                </div>
              ))}
            </dl>

            {/* CTA pills */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="soft-btn-solid soft-btn no-underline"
                >
                  Visit the live site
                  <span aria-hidden="true">{"->"}</span>
                </a>
              )}
              <Link href="/contact" className="soft-btn no-underline">
                Start a project like this
                <span aria-hidden="true">{"->"}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* scroll-blur fallback driver (no-op on the native path) */}
        <HeroScrollDriver />
      </section>
    </div>
  );
}

export default ProjectStage;
