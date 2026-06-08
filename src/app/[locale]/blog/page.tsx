import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, CalendarDays } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/Reveal";
import { getDictionary } from "@/i18n/dictionaries";
import { href, routes } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { type Locale } from "@/lib/site";

function formatDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "de" ? "de-DE" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale).blog;
  return pageMeta({
    locale,
    slug: routes.blog,
    title: d.hero.title,
    description: d.hero.subtitle,
  });
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const d = dict.blog;

  return (
    <>
      <PageHero
        eyebrow={d.hero.eyebrow}
        title={d.hero.title}
        subtitle={d.hero.subtitle}
      />

      <Section tone="ink">
        <div className="grid gap-6 md:grid-cols-2">
          {d.posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <Link
                href={`${href(locale, routes.blog)}/${post.slug}` as Route}
                className="group flex h-full flex-col rounded-2xl bg-ink-2 p-7 ring-1 ring-line transition-colors hover:ring-accent/40"
              >
                <div className="flex items-center gap-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {formatDate(post.date, locale)}
                  </span>
                  <span aria-hidden>·</span>
                  <span>
                    {post.readingTime} {d.readingTime}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold leading-snug">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-muted">{post.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  {d.readMore}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
