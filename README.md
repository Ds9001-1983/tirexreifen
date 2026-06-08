# TIREX – Website (Redesign)

Zweisprachige (DE/EN) Business-Website für **TIREX, Inh. Aldiwani Ababakr** –
Gebrauchtreifen-Export weltweit. Redesign der bestehenden Seite tirexreifen.de
mit Fokus auf **mehr Anfragen**, funktionierender Navigation und prominentem
WhatsApp-Kontakt.

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS 4** (Design-System in `src/app/globals.css`)
- **Lenis** (Smooth-Scroll) + **GSAP/ScrollTrigger** (dynamisch geladen)
- **lucide-react** Icons · **react-hook-form + zod** (Kontaktformular)
- i18n über `[locale]`-Segment (DE/EN) ohne externe Lib

## Entwicklung

```bash
pnpm install
pnpm dev      # http://localhost:3000  (→ /de bzw. /en)
pnpm build    # Produktions-Build
pnpm start    # Build lokal servieren
pnpm lint
```

## Struktur

```
src/
  app/[locale]/         # alle Seiten (de/en): start, leistungen, preise,
                        # ueber-uns, team, faq, kontakt, blog, jobs,
                        # impressum, datenschutz, blog/[slug]
  app/api/kontakt/      # Endpoint für das Anfrageformular
  app/sitemap.ts        # Sitemap mit hreflang-Alternates
  app/robots.ts
  components/           # Header, Footer, WhatsAppFab, CTA, Form, …
  content/de.ts, en.ts  # gesamte Copy (Single Source of Truth)
  i18n/                 # Locale-Konfig + Dictionary-Loader
  lib/site.ts           # Stammdaten (Adresse, Telefon, WhatsApp, Marken …)
  middleware.ts         # Locale-Erkennung & Redirect /  → /de | /en
```

## Konfiguration / Stammdaten

Zentral in **`src/lib/site.ts`** (Adresse, Telefon, WhatsApp-Nummer,
Öffnungszeiten, Marken, Geokoordinaten). Texte in `src/content/{de,en}.ts`.

## Offene Platzhalter (vom Kunden zu ergänzen)

- **Gründer-/Teamfotos** (aktuell Initialen-Platzhalter)
- **Logo** (aktuell Wortmarke „TIREX")
- **Preise/Konditionen** (aktuell „Preis auf Anfrage")
- **USt-ID** und rechtliche Prüfung von Impressum & Datenschutz
- **Google-Business-Place** für exakte Maps-Verlinkung (Geo in `site.ts`)

## Kontaktformular → E-Mail (für Live-Betrieb)

`src/app/api/kontakt/route.ts` validiert und protokolliert aktuell nur. Für den
Live-Betrieb einen Mailversand anbinden (z. B. [Resend](https://resend.com)) und
den API-Key als Umgebungsvariable setzen:

```
RESEND_API_KEY=…   # in Vercel → Project → Settings → Environment Variables
```

## Deploy

Vercel (Framework wird automatisch erkannt, Region `fra1`). Domain
`tirexreifen.de` im Vercel-Projekt verbinden.

---

Made with ❤️ by SUPERBRAND.marketing – Dein Superheld für deine Werbung.
