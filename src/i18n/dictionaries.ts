import type { Locale } from "@/lib/site";
import { de } from "@/content/de";
import { en } from "@/content/en";

/** Die Dictionary-Struktur leitet sich aus der deutschen Fassung ab. */
export type Dictionary = typeof de;

const dictionaries: Record<Locale, Dictionary> = { de, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? de;
}
