import { SITE, type Locale } from "@/lib/site";

/** Rendert ein JSON-LD-Script (Strukturdaten für Suchmaschinen). */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Schema.org LocalBusiness aus den Stammdaten. */
export function localBusinessSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    name: SITE.name,
    legalName: SITE.legalName,
    image: `${SITE.url}/img/og.jpg`,
    url: `${SITE.url}/${locale}`,
    telephone: SITE.phoneDisplay,
    email: SITE.email,
    foundingDate: String(SITE.foundingYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.street,
      postalCode: SITE.postalCode,
      addressLocality: SITE.city,
      addressCountry: SITE.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    areaServed: "Worldwide",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: SITE.hours.monFri.open,
        closes: SITE.hours.monFri.close,
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: SITE.hours.sat.open,
        closes: SITE.hours.sat.close,
      },
    ],
  };
}

/** Schema.org FAQPage. */
export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}
