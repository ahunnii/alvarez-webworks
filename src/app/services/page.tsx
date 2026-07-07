import { type Metadata } from "next";
import Link from "next/link";

import { PAGE_ART, PAGE_STAGE_IMAGE, SERVICES, SITE } from "~/content";
import { breadcrumbs } from "~/lib/schema";
import { PageStage } from "../_components/page-stage";
import { BigCta } from "../_components/sections";
import { JsonLd } from "../_components/json-ld";
import { Reveal } from "../_components/reveal";

export const metadata: Metadata = {
  title: "Services in Frankenmuth & the Great Lakes Bay Region",
  description:
    "Four things, done well: a new website, getting online from zero, getting found on Google, and care plans — for small businesses in Frankenmuth, Saginaw, Bay City, and Midland.",
  alternates: { canonical: "/services" },
};

const itemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: SERVICES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.title,
    url: `${SITE.url}/services/${s.slug}`,
  })),
};

export default function ServicesPage() {
  return (
    <>
      <PageStage
        art={PAGE_ART.services.art}
        motif={PAGE_ART.services.motif}
        image={PAGE_STAGE_IMAGE.services}
      />
      <div className="over-scene">
        <JsonLd
          data={[
            breadcrumbs([
              { name: "Home", url: SITE.url },
              { name: "Services", url: `${SITE.url}/services` },
            ]),
            itemList,
          ]}
        />
        <section className="grain">
          <div className="mx-auto max-w-6xl px-5 pt-32 pb-16 md:px-8 md:pt-40 md:pb-20">
            <h1 className="font-display max-w-2xl text-4xl font-semibold text-fg md:text-5xl">
              What I can do for you
            </h1>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {SERVICES.map((s, i) => (
                <Reveal key={s.slug} delay={i * 70}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="card group block h-full p-7 no-underline md:p-8"
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[11px] tracking-[0.2em] text-muted-2">
                        {s.code}
                      </p>
                      <span
                        className="font-sans text-sm text-accent opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      >
                        {"->"}
                      </span>
                    </div>
                    <h2 className="font-display mt-3 text-xl font-semibold text-fg group-hover:text-accent md:text-2xl">
                      {s.title}
                    </h2>
                    <p className="mt-3 leading-relaxed text-body">{s.short}</p>
                    <ul className="mt-5 space-y-2 text-[15px] text-body">
                      {s.includes.slice(0, 3).map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className="text-accent" aria-hidden="true">
                            ✓
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <BigCta />
      </div>
    </>
  );
}
