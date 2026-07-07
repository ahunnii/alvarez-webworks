/* ─────────────────────────────────────────────────────────
   JSON-LD builders — typed as plain objects so we don't add a
   schema-dts dependency. Every builder pulls facts straight from
   src/content.ts; nothing here invents a claim that isn't already
   published on the page (no review stars, no invented aggregate
   ratings — that's spam, and Google penalizes it).
   ───────────────────────────────────────────────────────── */

import { PRICING, SERVICES, SITE } from "~/content";

/** Minimal local stand-in for schema-dts — keeps builders typed
 * without pulling in the dependency. */
export type JsonLdObject = Record<string, unknown>;

const GREAT_LAKES_BAY = "Great Lakes Bay Region";

/**
 * ProfessionalService (LocalBusiness subtype) for the whole site.
 * SITE.phone is a known placeholder — TODO(Andrew): replace with
 * the real business number in src/content.ts; this builder just
 * reflects whatever SITE.phone currently holds.
 */
export function professionalService(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
    // TODO(Andrew): SITE.phone is a placeholder (616) 555-0199 — flows
    // straight from content.ts. Replace it there once you have a real number.
    telephone: SITE.phone,
    description: SITE.tagline,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressRegion: "MI",
      addressCountry: "US",
    },
    areaServed: [
      ...SITE.areaServed.map((city) => ({
        "@type": "City",
        name: city,
      })),
      {
        "@type": "Place",
        name: GREAT_LAKES_BAY,
      },
    ],
    priceRange: "$900–$3,500",
    founder: person(),
    sameAs: [],
  };
}

/** Person schema for Andrew — used site-wide (as founder) and on /about. */
export function person(): JsonLdObject {
  return {
    "@type": "Person",
    name: SITE.owner,
    jobTitle: "Owner & Web Developer",
    worksFor: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
  };
}

/** WebSite schema — site-wide, pairs with ProfessionalService in layout.tsx. */
export function webSite(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    description: SITE.tagline,
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
  };
}

/**
 * Service schema for a single SERVICES entry, keyed by slug.
 * Includes an Offer when the tier pricing has a real range (skips
 * "Something Bigger", which is "Let's talk" — no fabricated price).
 */
export function service(slug: (typeof SERVICES)[number]["slug"]): JsonLdObject {
  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) return {};

  const offers = PRICING.tiers
    .filter((t) => /^\$[\d,]+/.test(t.priceFrom))
    .map((t) => ({
      "@type": "Offer",
      name: t.name,
      price: t.priceFrom.replace(/[^0-9.]/g, ""),
      priceCurrency: "USD",
      description: t.blurb,
    }));

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.title,
    description: svc.short,
    provider: {
      "@type": "ProfessionalService",
      "@id": `${SITE.url}/#business`,
      name: SITE.name,
    },
    areaServed: SITE.areaServed.map((city) => ({
      "@type": "City",
      name: city,
    })),
    url: `${SITE.url}/services/${svc.slug}`,
    ...(slug === "new-website" && offers.length > 0 ? { offers } : {}),
  };
}

/**
 * FAQPage schema — works for both SERVICES[n].faq and FAQ_GENERAL
 * since both are arrays of { q, a }.
 */
export function faqPage(
  qas: ReadonlyArray<{ q: string; a: string }>,
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: qas.map((qa) => ({
      "@type": "Question",
      name: qa.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: qa.a,
      },
    })),
  };
}

/** BreadcrumbList schema — items are ordered [{ name, url }]. */
export function breadcrumbs(
  items: ReadonlyArray<{ name: string; url: string }>,
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** AboutPage schema for /about. */
export function aboutPage(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${SITE.owner} — ${SITE.name}`,
    url: `${SITE.url}/about`,
    mainEntity: person(),
  };
}

/**
 * OfferCatalog for /pricing — the published tiers plus the care
 * plan. Ranges are strings on purpose (they're ranges, not a single
 * price); only priceFrom tiers with a real number get a `price`.
 */
export function offerCatalog(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${SITE.name} pricing`,
    url: `${SITE.url}/pricing`,
    itemListElement: [
      ...PRICING.tiers.map((t) => ({
        "@type": "Offer",
        name: t.name,
        description: t.blurb,
        priceSpecification: {
          "@type": "PriceSpecification",
          price: /^\$[\d,]+/.test(t.priceFrom)
            ? t.priceFrom.replace(/[^0-9.]/g, "")
            : undefined,
          priceCurrency: "USD",
          description: t.range,
        },
      })),
      {
        "@type": "Offer",
        name: PRICING.care.name,
        description: PRICING.care.blurb,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: PRICING.care.price.replace(/[^0-9.]/g, ""),
          priceCurrency: "USD",
          unitText: "MONTH",
        },
      },
    ],
  };
}
