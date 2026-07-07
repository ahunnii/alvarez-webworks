import { type Metadata } from "next";
import Link from "next/link";

import { ABOUT, PAGE_ART, PAGE_STAGE_IMAGE, SHOTS, SITE } from "~/content";
import { aboutPage, breadcrumbs, person } from "~/lib/schema";
import { BigCta } from "../_components/sections";
import { JsonLd } from "../_components/json-ld";
import { PhotoSlot } from "../_components/photo-slot";
import { WhyAlvarez } from "../_components/why-alvarez";
import { PageStage } from "../_components/page-stage";

export const metadata: Metadata = {
  title: "About Andrew — the Person Who Builds Your Website",
  description:
    "Alvarez Webworks is one person in Frankenmuth, Michigan: Andrew. The one who answers your email, designs your site, and builds it are all the same person.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageStage
        art={PAGE_ART.about.art}
        motif={PAGE_ART.about.motif}
        image={PAGE_STAGE_IMAGE.about}
      />
      <div className="over-scene">
        <JsonLd
          data={[
            person(),
            aboutPage(),
            breadcrumbs([
              { name: "Home", url: SITE.url },
              { name: "About", url: `${SITE.url}/about` },
            ]),
          ]}
        />
        <section className="grain">
          <div className="mx-auto max-w-6xl px-5 pt-32 pb-16 md:px-8 md:pt-40 md:pb-20">
            {/* Contrast fix: .eyebrow (text-muted-2) sits bare over
                PageStage's top band here (pt-32/pt-40, inside the
                band's 40svh zone) — the band only clears 4.5:1 for
                muted-2 with a thin ~4.9:1 margin (see page-stage.tsx),
                risky right at the band's edge on short viewports.
                Switched to text-body — same mono/tracked look, safer
                token, smallest change. */}
            <p className="font-mono text-[0.78rem] font-medium tracking-[0.18em] text-body uppercase">
              About the owner (that&apos;s the whole staff)
            </p>
            <h1 className="font-display mt-3 max-w-2xl text-4xl font-semibold text-fg md:text-5xl">
              {ABOUT.headline}
            </h1>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="card p-7 md:p-9">
            <div className="md:float-right md:ml-9 md:mb-6 md:w-[280px] lg:w-[320px]">
              {/* portrait — replace /public/andrew.jpg. Slight propped-
                  photo tilt, straightens on hover; killed entirely
                  under prefers-reduced-motion (see globals.css). */}
              <div className="photo-prop mx-auto w-full max-w-[280px] md:max-w-none">
                <PhotoSlot shot={SHOTS.aboutPortrait} className="aspect-[4/5]" />
                <dl className="mt-4 space-y-1.5 px-1 pb-1">
                  {ABOUT.facts.map((f) => (
                    <div
                      key={f.k}
                      className="flex items-baseline justify-between gap-3 border-b border-line py-1.5 text-[15px] last:border-0"
                    >
                      <dt className="font-mono text-xs tracking-wider text-muted-2 uppercase">
                        {f.k}
                      </dt>
                      <dd className="font-medium text-fg">{f.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="space-y-5 text-lg leading-relaxed text-body">
              <p>
                Alvarez Webworks is a one-person web design studio in Frankenmuth,
                Michigan, serving the Great Lakes Bay Region.
              </p>
              {ABOUT.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-4 clear-both">
              <Link href="/pricing" className="btn btn-primary">
                See plain pricing
              </Link>
              <a href={SITE.phoneHref} className="btn btn-ghost">
                {SITE.phone}
              </a>
            </div>
          </div>
        </section>

        <section id="why-alvarez" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <WhyAlvarez />
        </section>

        <BigCta />
      </div>
    </>
  );
}
