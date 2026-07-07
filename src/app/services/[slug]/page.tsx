import { type Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PAGE_ART, PAGE_STAGE_IMAGE, SERVICES, SHOTS, SITE, type Shot } from "~/content";
import { breadcrumbs, faqPage, service } from "~/lib/schema";
import { BigCta } from "../../_components/sections";
import { JsonLd } from "../../_components/json-ld";
import { Reveal } from "../../_components/reveal";
import { PhotoSlot } from "../../_components/photo-slot";
import { PageStage } from "../../_components/page-stage";

type ServiceSlug = (typeof SERVICES)[number]["slug"];

const shotFor: Record<ServiceSlug, Shot> = {
  "new-website": SHOTS.serviceNewWebsite,
  "get-online": SHOTS.serviceGetOnline,
  "get-found": SHOTS.serviceGetFound,
  "care-plan": SHOTS.serviceCarePlan,
};

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) return {};
  return {
    title: svc.title,
    description: svc.short,
    alternates: { canonical: `/services/${svc.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) notFound();

  const others = SERVICES.filter((s) => s.slug !== svc.slug);

  return (
    <>
      <PageStage
        art={PAGE_ART.services.art}
        motif={PAGE_ART.services.motif}
        image={PAGE_STAGE_IMAGE.servicesDetail}
      />
      <div className="over-scene">
        <JsonLd
          data={[
            service(svc.slug),
            faqPage(svc.faq),
            breadcrumbs([
              { name: "Home", url: SITE.url },
              { name: "Services", url: `${SITE.url}/services` },
              { name: svc.title, url: `${SITE.url}/services/${svc.slug}` },
            ]),
          ]}
        />
        <section className="grain">
          <div className="mx-auto max-w-6xl px-5 pt-32 pb-16 md:px-8 md:pt-40 md:pb-20">
            {/* Contrast fix: .eyebrow is text-muted-2 (needs 4.5:1); this
                sits bare over PageStage's top-band gradient, which only
                clears 4.5:1 for muted-2 with a thin margin (~4.9:1) and
                only within the band's first 40svh — risky for a label
                that can land right at that edge on short viewports.
                Switched to text-body (11.05:1 opaque; ~8.2:1 over the
                top band's worst-case floor per page-stage.tsx's math) —
                same mono/tracked styling, safer token, smallest change. */}
            <p className="font-mono text-[0.78rem] font-medium tracking-[0.18em] text-body uppercase">
              {svc.code}
            </p>
            <h1 className="font-display mt-3 max-w-2xl text-4xl font-semibold text-fg md:text-5xl">
              {svc.hero}
            </h1>

            <PhotoSlot
              shot={shotFor[svc.slug]}
              className="aspect-[21/9] my-10"
              sizes="(max-width: 768px) 100vw, 900px"
            />

            <div className="mt-8 max-w-prose space-y-5 text-lg leading-relaxed text-body">
              {svc.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <Reveal>
              <div className="card mt-10 max-w-2xl p-8">
                <h2 className="font-display text-xl font-semibold text-fg">
                  What&apos;s included
                </h2>
                <ul className="mt-5 space-y-2 text-[15px] text-body">
                  {svc.includes.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span className="text-accent" aria-hidden="true">
                        ✓
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <div className="mt-14 max-w-2xl">
              <h2 className="font-display text-2xl font-semibold text-fg">
                Frequently asked
              </h2>
              <div className="mt-6 space-y-3">
                {svc.faq.map((f) => (
                  <details key={f.q} className="card p-6">
                    <summary className="cursor-pointer font-medium text-fg">{f.q}</summary>
                    <p className="mt-3 leading-relaxed text-body">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>

            {/* Contrast fix: the "Also see" label is text-muted-2 sitting
                bare over the stage (no card), which the design invariant
                forbids regardless of scroll position (muted text must
                always sit on a frosted/opaque surface, never bare on the
                scene). Wrapped in .card-outline — smallest change that
                gives the label its guaranteed-contrast floor (see
                .card-outline's own verified-contrast comment in
                globals.css) without altering the visual weight of the
                section (border-t swapped for the card's own hairline). */}
            <div className="card-outline mt-14 max-w-2xl px-6 py-6 md:px-7 md:py-7">
              <p className="font-mono text-xs tracking-[0.16em] text-muted-2 uppercase">
                Also see
              </p>
              <div className="mt-3 flex flex-wrap gap-4">
                {others.map((o) => (
                  <Link
                    key={o.slug}
                    href={`/services/${o.slug}`}
                    className="font-medium text-accent underline decoration-2 underline-offset-4 hover:text-accent-strong"
                  >
                    {o.nav} {"->"}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
        <BigCta />
      </div>
    </>
  );
}
