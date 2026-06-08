// Zentrale Stammdaten (Single Source of Truth) — aus Notion-Lead PROT-22 + tirexreifen.de
export const SITE = {
  name: "TIREX",
  legalName: "TIREX – Inh. Aldiwani Ababakr",
  owner: "Aldiwani Ababakr",
  domain: "tirexreifen.de",
  url: "https://www.tirexreifen.de",
  email: "info@tirexreifen.de",
  // Telefon / WhatsApp
  phoneDisplay: "+49 179 116 4536",
  phoneHref: "tel:+491791164536",
  whatsappNumber: "491791164536",
  // Adresse
  street: "Berßeller Straße 10a",
  postalCode: "38835",
  city: "Osterwieck",
  district: "OT Schauen",
  countryCode: "DE",
  // Geokoordinaten (Osterwieck, Näherung — bei Bedarf mit Google Business Place verfeinern)
  geo: { lat: 51.9706, lng: 10.7106 },
  // Eckdaten
  foundingYear: 1988,
  yearsExperience: 37,
  exportCountries: 100,
  // Öffnungszeiten (für Schema.org openingHours)
  hours: {
    monFri: { open: "08:00", close: "18:00" },
    sat: { open: "08:00", close: "16:00" },
    sun: null,
  },
  // Marken, die gehandelt werden (KEINE Fake-Logos — saubere Markenleiste)
  brands: [
    "Michelin",
    "Continental",
    "Bridgestone",
    "Goodyear",
    "Pirelli",
    "Dunlop",
    "Hankook",
    "Yokohama",
    "Toyo Tires",
    "Kumho",
    "BFGoodrich",
    "Firestone",
  ],
  social: {
    // Platzhalter — sobald Profile vorliegen ergänzen
    instagram: "",
    facebook: "",
  },
} as const;

export type Locale = "de" | "en";

/** Baut einen wa.me-Deeplink mit vorausgefüllter Nachricht. */
export function whatsappLink(text: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/** Google-Maps-Link auf die Adresse. */
export function mapsLink(): string {
  const q = encodeURIComponent(
    `${SITE.street}, ${SITE.postalCode} ${SITE.city} ${SITE.district}`,
  );
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

/** Eingebetteter Google-Maps-Iframe (ohne API-Key). */
export function mapsEmbed(): string {
  const q = encodeURIComponent(
    `${SITE.street}, ${SITE.postalCode} ${SITE.city}`,
  );
  return `https://maps.google.com/maps?q=${q}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
}
