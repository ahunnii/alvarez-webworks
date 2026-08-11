import { type Metadata } from "next";

import { CONTACT, PAGE_ART, PAGE_STAGE_IMAGE, SHOTS, SITE } from "~/content";
import { breadcrumbs } from "~/lib/schema";
import { PageHero, PageStage } from "../_components/page-stage";
import { BigCta } from "../_components/sections";
import { ContactForm } from "../_components/contact-form";
import { JsonLd } from "../_components/json-ld";
import { PhotoSlot } from "../_components/photo-slot";

export const metadata: Metadata = {
  title: "Contact Andrew — Frankenmuth Web Developer",
  description:
    "Tell me what you're working on, or just call. You'll hear back from me, personally, by the next business day — Frankenmuth & the Great Lakes Bay Region.",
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
        {/* kicker/h1/lede now render bottom-left of PageStage's
            art-showcase band via PageHero. The dt/contact-info blocks
            (phone, email, location line, photo) and the form follow
            BELOW the band as the first over-scene content — both dt
            labels stay text-body (same safer token the old inline
            top-band fix used; see PageBottomBand's contrast comment in
            page-stage.tsx for why bottom-left clears both floors —
            though these labels now sit well past the band entirely,
            over the scrolled/scrimmed backdrop, so they're doubly
            safe). */}
        <PageHero
          kicker="Contact"
          title={CONTACT.headline}
          lede={CONTACT.sub}
        />
        <section className="grain">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-16 pb-16 md:grid-cols-2 md:px-8 md:pt-20 md:pb-20">
            <div>
              <dl className="space-y-6">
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
                    Region.
                  </p>
                  <p className="mt-3 leading-relaxed text-body">
                    {CONTACT.hours}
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
