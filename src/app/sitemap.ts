import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { routes } from "@/i18n/config";
import { de } from "@/content/de";

// Indexierbare Seiten (Impressum/Datenschutz sind noindex und fehlen bewusst).
const slugs = [
  routes.home,
  routes.leistungen,
  routes.preise,
  routes.ueberUns,
  routes.team,
  routes.faq,
  routes.kontakt,
  routes.blog,
  routes.jobs,
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-06-08");

  const entries: MetadataRoute.Sitemap = slugs.map((slug) => {
    const path = slug ? `/${slug}` : "";
    return {
      url: `${SITE.url}/de${path}`,
      lastModified,
      changeFrequency: "monthly",
      priority: slug === routes.home ? 1 : 0.7,
      alternates: {
        languages: {
          de: `${SITE.url}/de${path}`,
          en: `${SITE.url}/en${path}`,
        },
      },
    };
  });

  // Blog-Artikel
  for (const post of de.blog.posts) {
    entries.push({
      url: `${SITE.url}/de/${routes.blog}/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "yearly",
      priority: 0.5,
      alternates: {
        languages: {
          de: `${SITE.url}/de/${routes.blog}/${post.slug}`,
          en: `${SITE.url}/en/${routes.blog}/${post.slug}`,
        },
      },
    });
  }

  return entries;
}
