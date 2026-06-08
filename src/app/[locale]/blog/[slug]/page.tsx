import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { CTASection } from "@/components/CTASection";
import { getDictionary } from "@/i18n/dictionaries";
import { de } from "@/content/de";
import { href, routes, locales } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { type Locale } from "@/lib/site";

function formatDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "de" ? "de-DE" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    de.blog.posts.map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getDictionary(locale).blog.posts.find((p) => p.slug === slug);
  if (!post) return {};
  return pageMeta({
    locale,
    slug: `${routes.blog}/${slug}`,
    title: post.title,
    description: post.excerpt,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const dict = getDictionary(locale);
  const post = dict.blog.posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <Section tone="ink-2">
        <article className="mx-auto max-w-3xl">
          <Link
            href={href(locale, routes.blog) as Route}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            {dict.blog.backToBlog}
          </Link>
          <div className="mt-6 flex items-center gap-3 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" />
              {formatDate(post.date, locale)}
            </span>
            <span aria-hidden>·</span>
            <span>
              {post.readingTime} {dict.blog.readingTime}
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
            {post.title}
          </h1>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-white/85">
            {post.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </article>
      </Section>

      <CTASection
        locale={locale}
        dict={dict}
        title={dict.home.finalCta.title}
        text={dict.home.finalCta.text}
        whatsappPrefill={dict.home.finalCta.whatsappPrefill}
      />
    </>
  );
}
