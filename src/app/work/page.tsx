import { type Metadata } from "next";
import Link from "next/link";

import { PAGE_ART, PAGE_STAGE_IMAGE, PROJECTS, SITE, WORK } from "~/content";
import { breadcrumbs } from "~/lib/schema";
import { PageStage } from "../_components/page-stage";
import { BigCta } from "../_components/sections";
import { JsonLd } from "../_components/json-ld";
import { Reveal } from "../_components/reveal";

export const metadata: Metadata = {
  title: "Our Work — Real Client Projects",
  description:
    "Real client work — small businesses and platforms I've worked with through the Center for Generative Justice.",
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
        <section className="grain">
          <div className="mx-auto max-w-6xl px-5 pt-32 pb-16 md:px-8 md:pt-40 md:pb-20">
          <h1 className="font-display max-w-2xl text-4xl font-semibold text-fg md:text-5xl">
            {WORK.headline}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">{WORK.intro}</p>

          {/* project grid — every PROJECTS entry now has its own detail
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
                  <Link
                    href={`/work/${p.slug}`}
                    className="card-outline card-outline-hover group block overflow-hidden no-underline"
                  >
                    <div
                      className="relative aspect-[4/3] w-full"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${p.art[0]}, ${p.art[1]})`,
                      }}
                      aria-hidden="true"
                    >
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        {p.tags.slice(0, 2).map((t) => (
                          <span key={t} className="chip chip-on-image">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 to-transparent" />
                      <h3 className="absolute bottom-3 left-4 right-4 font-display text-lg font-semibold text-fg group-hover:text-accent md:text-xl">
                        {p.title}
                      </h3>
                    </div>
                  </Link>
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
