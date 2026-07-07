import { type Metadata } from "next";

import { CONTACT, PAGE_ART, PAGE_STAGE_IMAGE, SHOTS, SITE } from "~/content";
import { breadcrumbs } from "~/lib/schema";
import { PageStage } from "../_components/page-stage";
import { BigCta } from "../_components/sections";
import { ContactForm } from "../_components/contact-form";
import { JsonLd } from "../_components/json-ld";
import { PhotoSlot } from "../_components/photo-slot";

export const metadata: Metadata = {
  title: "Contact Andrew — Frankenmuth Web Developer",
  description:
    "Tell me what you're working on, or just call. You'll hear back from me, personally, within one business day — Frankenmuth & the Great Lakes Bay Region.",
  alternates: { canonical: "/contact" },
};

const contactPage = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Alvarez Webworks",
  url: `${SITE.url}/contact`,
};

export default function ContactPage() {
  return (
    <>
      <PageStage
        art={PAGE_ART.contact.art}
        motif={PAGE_ART.contact.motif}
        image={PAGE_STAGE_IMAGE.contact}
      />
      <div className="over-scene">
        <JsonLd
          data={[
            contactPage,
            breadcrumbs([
              { name: "Home", url: SITE.url },
              { name: "Contact", url: `${SITE.url}/contact` },
            ]),
          ]}
        />
        <section className="grain">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-32 pb-16 md:grid-cols-2 md:px-8 md:pt-40 md:pb-20">
            <div>
              <h1 className="font-display text-4xl font-semibold text-fg md:text-5xl">
                {CONTACT.headline}
              </h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-body">
                {CONTACT.sub}
              </p>

              {/* Contrast fix: both dt labels below (phone + email) sit
                  bare over the stage, inside PageStage's top band (this
                  block starts right after the h1/sub, well within the
                  band's first 40svh on any real viewport). The top band
                  clears 4.5:1 for muted-2 with only a thin ~4.9:1 margin
                  (see page-stage.tsx's contrast comment) — switched both
                  dt labels from text-muted-2 to text-body (11.05:1
                  opaque; ~8.2:1 over the top band's worst-case floor),
                  same mono/tracked look, smallest safe change. */}
              <dl className="mt-10 space-y-6">
                <div>
                  <dt className="font-mono text-xs tracking-[0.16em] text-body uppercase">
                    {CONTACT.phoneLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={SITE.phoneHref}
                      className="font-mono text-2xl font-medium text-accent hover:text-accent-strong"
                    >
                      {SITE.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs tracking-[0.16em] text-body uppercase">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${SITE.email}`}
                      className="font-medium text-fg hover:text-accent"
                    >
                      {SITE.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <p className="leading-relaxed text-body">
                    Based in Frankenmuth, Michigan — serving the Great Lakes Bay
                    Region. Replies within one business day.
                  </p>
                </div>
              </dl>

              <PhotoSlot shot={SHOTS.contactSide} className="aspect-[4/3] mt-8" />
            </div>

            <div>
              <p className="mb-5 text-body">{CONTACT.formNote}</p>
              <div className="card p-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
        <BigCta />
      </div>
    </>
  );
}
