import { type Metadata } from "next";

import {
  COMING_SOON,
  PAGE_ART,
  PAGE_STAGE_IMAGE,
  PROJECTS,
  SITE,
  WORK,
} from "~/content";
import { breadcrumbs } from "~/lib/schema";
import { PageHero, PageStage } from "../_components/page-stage";
import { BigCta } from "../_components/sections";
import { JsonLd } from "../_components/json-ld";
import { Reveal } from "../_components/reveal";
import { coverForSlug, ProjectCard } from "../_components/project/project-card";

export const metadata: Metadata = {
  title: "Our Work — Real Client Projects",
  description:
    "Real projects for real businesses — websites and platforms I've built and still maintain, many through the Center for Generative Justice and its participants.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageStage
        art={PAGE_ART.work.art}
        motif={PAGE_ART.work.motif}
        image={PAGE_STAGE_IMAGE.work}
      />
      <div className="over-scene">
        <JsonLd
          data={[
            breadcrumbs([
              { name: "Home", url: SITE.url },
              { name: "Work", url: `${SITE.url}/work` },
            ]),
          ]}
        />
        <PageHero kicker="Work" title={WORK.headline} lede={WORK.intro} />
        <section className="grain">
          <div className="mx-auto max-w-6xl px-5 pt-16 pb-16 md:px-8 md:pt-20 md:pb-20">
          {/* project grid — every PROJECTS entry has its own detail
              page at /work/[slug] (chips, facts, brief, etc.); this grid
              is the front door to those pages, same card treatment as
              the homepage WorkGrid. */}
          <div className="mt-16">
            <h2 className="font-display text-2xl font-semibold text-fg md:text-3xl">
              Every project, in one place
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 80}>
                  <ProjectCard
                    href={`/work/${p.slug}`}
                    title={p.title}
                    tags={p.tags}
                    art={p.art}
                    cover={coverForSlug(p.slug)}
                  />
                </Reveal>
              ))}
            </div>
          </div>

          {/* in the works — COMING_SOON sites: built or underway, not
              launched yet. Non-clickable cards with an empty dashed
              frame (see project-card.tsx). */}
          <div className="mt-16">
            <h2 className="font-display text-2xl font-semibold text-fg md:text-3xl">
              In the works
            </h2>
            <p className="mt-3 max-w-2xl text-body">
              Sites I'm building right now. Each one gets a full write-up
              here once it launches.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {COMING_SOON.map((c, i) => (
                <Reveal key={c.id} delay={(i % 3) * 80}>
                  <ProjectCard
                    href={null}
                    title={c.title}
                    tags={c.tags}
                    art={c.art}
                    cover={null}
                  />
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <h2 className="font-display text-2xl font-semibold text-fg md:text-3xl">
              What a project looks like, week by week
            </h2>
            <ol className="mt-10 max-w-2xl">
              {WORK.walkthrough.map((w, i) => (
                <li key={w.step} className="relative border-l border-line pb-10 pl-6">
                  <Reveal delay={i * 70}>
                    <p className="font-sans text-sm font-medium tracking-[0.16em] text-accent">
                      {w.step}
                    </p>
                    <h3 className="font-display mt-2 text-xl font-semibold text-fg">
                      {w.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-body">{w.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <Reveal>
            <div className="card relative mt-16 max-w-2xl p-8">
              <span className="eyebrow absolute -top-3.5 left-6 bg-surface px-2">
                Honest by policy
              </span>
              <p className="mt-2 leading-relaxed text-body">{WORK.honesty}</p>
            </div>
          </Reveal>
        </div>
      </section>
      <BigCta />
      </div>
    </>
  );
}
