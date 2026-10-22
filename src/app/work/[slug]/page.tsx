import { type Metadata } from "next";
import { notFound } from "next/navigation";

import { CLOSERS, PROJECTS, SITE } from "~/content";
import { breadcrumbs } from "~/lib/schema";
import { BigCta } from "../../_components/sections";
import { JsonLd } from "../../_components/json-ld";
import { Reveal } from "../../_components/reveal";
import { ProjectStage } from "../../_components/project/project-stage";
import { MoreProjects } from "../../_components/project/more-projects";
import { DeviceGallery } from "../../_components/project/device-gallery";
import { BeforeAfterSlider } from "../../_components/project/before-after-slider";
import { ResultsBand } from "../../_components/project/results-band";

/* ─────────────────────────────────────────────────────────
   /work/[slug] — per-project detail page. <ProjectStage /> renders
   the project's own full-bleed art hero, reusing the same
   .hero-stage/.hero-scrim scroll-blur mechanic every other subpage
   now shares via <PageStage> (see project-stage.tsx / page-stage.tsx)
   — but with its own 100svh viewport + facts panel on top, where
   PageStage renders backdrop only.

   Below the stage, all content sits in `.over-scene` (the fixed
   stage needs a stacking-context sibling above it — same pattern
   as services/[slug]/page.tsx and work/page.tsx):
     - The brief (outlined panel, 2-3 short paragraphs)
     - What I built (checklist rows, outlined panel)
     - DeviceGallery (browser frame + device-width toggle),
       BeforeAfterSlider (only when project.beforeAfter is set),
       and ResultsBand (count-up stats) — the interactive trio in
       src/app/_components/project/.
     - MoreProjects ("Explore more projects" grid, excludes current)
     - BigCta (CLOSERS.work)
   ───────────────────────────────────────────────────────── */

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  /* Most entries have beforeAfter: null and only some carry the
     optional screenshot fields, so the `as const` union is awkward to
     narrow. This local widens it to the shape before-after-slider.tsx
     expects, without scattering casts through the JSX below. */
  const beforeAfter = project.beforeAfter as unknown as {
    before: readonly [string, string];
    after: readonly [string, string];
    beforeSrc?: string;
    afterSrc?: string;
    alts?: readonly [string, string];
    labels?: readonly [string, string];
    caption?: string;
  } | null;
  /* liveUrl is null for most entries — same literal-collapse as above. */
  const liveUrl = project.liveUrl as string | null;
  const liveHost = liveUrl ? new URL(liveUrl).host : null;

  return (
    <>
      <ProjectStage project={project} />
      <div className="over-scene">
        <JsonLd
          data={[
            breadcrumbs([
              { name: "Home", url: SITE.url },
              { name: "Work", url: `${SITE.url}/work` },
              { name: project.title, url: `${SITE.url}/work/${project.slug}` },
            ]),
          ]}
        />

        <section className="grain">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
            {/* ── The brief ── */}
            <Reveal>
              <div className="card-outline max-w-3xl p-7 md:p-9">
                <p className="eyebrow">The brief</p>
                <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-body md:text-base">
                  {project.brief.map((para) => (
                    <p key={para.slice(0, 24)}>{para}</p>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* ── What I built ── */}
            <div className="mt-14">
              <h2 className="font-display text-2xl font-semibold text-fg md:text-3xl">
                What I built
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {project.built.map((line, i) => (
                  <Reveal key={line} delay={(i % 4) * 70}>
                    <div className="card-outline flex h-full items-start gap-3 p-5">
                      <span className="mt-0.5 text-muted-2" aria-hidden="true">
                        ✓
                      </span>
                      <span className="text-[15px] leading-relaxed text-body">{line}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Interactive gallery: browser frame + device-width toggle
                + prev/next screen paging (device-gallery.tsx). */}
            <div className="mt-14">
              <h2 className="font-display text-2xl font-semibold text-fg md:text-3xl">
                A closer look
              </h2>
              <div className="mt-8">
                <Reveal>
                  <DeviceGallery screens={project.screens} host={liveHost} />
                </Reveal>
              </div>
            </div>

            {/* Draggable before/after comparison (keyboard: the divider
                is a native range input — before-after-slider.tsx). Only
                renders for projects with a confirmed before/after pair
                in content.ts (see the `beforeAfter` local above). */}
            {beforeAfter && (
              <div className="mt-14">
                <h2 className="font-display text-2xl font-semibold text-fg md:text-3xl">
                  Before &amp; after
                </h2>
                <div className="mt-8">
                  <Reveal>
                    <BeforeAfterSlider
                      before={beforeAfter.before}
                      after={beforeAfter.after}
                      beforeSrc={beforeAfter.beforeSrc}
                      afterSrc={beforeAfter.afterSrc}
                      alts={beforeAfter.alts}
                      labels={beforeAfter.labels ?? ["Before", "After"]}
                    />
                  </Reveal>
                  {beforeAfter.caption && (
                    <p className="mt-4 text-sm text-muted-2">
                      {beforeAfter.caption}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Count-up stats band (results-band.tsx; final values render
                immediately under no-JS / reduced motion). All current
                entries carry placeholder result rows pending real
                specifics from the owner — the quiet note below covers
                that without invoking the old "concept build" language,
                which is reserved for fictional portfolio pieces and
                doesn't belong on real client work. */}
            <div className="mt-14">
              <div className="card-outline p-7 md:p-10">
                <ResultsBand stats={project.results} />
              </div>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-2">
                Full details on this project are still being added.
              </p>
            </div>
          </div>
        </section>

        <MoreProjects currentSlug={project.slug} />
        <BigCta closer={CLOSERS.work} />
      </div>
    </>
  );
}
