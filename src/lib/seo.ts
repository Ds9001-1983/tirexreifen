import type { Metadata } from "next";
import type { Locale } from "@/lib/site";

/** Baut konsistente Per-Page-Metadaten inkl. hreflang-Alternates. */
export function pageMeta({
  locale,
  slug,
  title,
  description,
}: {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
}): Metadata {
  const path = slug ? `/${locale}/${slug}` : `/${locale}`;
  const de = slug ? `/de/${slug}` : "/de";
  const en = slug ? `/en/${slug}` : "/en";

  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: { de, en, "x-default": de },
    },
    openGraph: { title, description, url: path },
  };
}
