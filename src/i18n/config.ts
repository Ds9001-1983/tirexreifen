import type { Locale } from "@/lib/site";

export const locales: Locale[] = ["de", "en"];
export const defaultLocale: Locale = "de";

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}

/** Geteilte Route-Slugs (gleich in DE/EN, Labels werden übersetzt). */
export const routes = {
  home: "",
  leistungen: "leistungen",
  preise: "preise",
  ueberUns: "ueber-uns",
  team: "team",
  faq: "faq",
  kontakt: "kontakt",
  blog: "blog",
  jobs: "jobs",
  impressum: "impressum",
  datenschutz: "datenschutz",
} as const;

/** Baut einen lokalisierten Pfad, z. B. href("de", "leistungen") -> "/de/leistungen". */
export function href(locale: Locale, slug = ""): string {
  return slug ? `/${locale}/${slug}` : `/${locale}`;
}
