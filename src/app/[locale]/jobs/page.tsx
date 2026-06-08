import type { Metadata } from "next";
import { Check, MessageCircle, Mail, Briefcase } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import Reveal from "@/components/Reveal";
import { getDictionary } from "@/i18n/dictionaries";
import { routes } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { SITE, whatsappLink, type Locale } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale).jobs;
  return pageMeta({
    locale,
    slug: routes.jobs,
    title: d.hero.title,
    description: d.hero.subtitle,
  });
}

export default async function JobsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const d = dict.jobs;

  return (
    <>
      <PageHero
        eyebrow={d.hero.eyebrow}
        title={d.hero.title}
        subtitle={d.hero.subtitle}
      />

      <Section tone="ink">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              {d.openTitle}
            </h2>
            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-ink-2 p-6 ring-1 ring-line">
              <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <p className="text-muted">{d.openEmpty}</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              {d.whyTitle}
            </h2>
            <ul className="mt-6 space-y-3">
              {d.why.map((w) => (
                <li key={w} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-white/90">{w}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section tone="ink-2">
        <Reveal>
          <div className="rounded-3xl bg-ink-3 p-8 text-center ring-1 ring-line sm:p-12">
            <h2 className="mx-auto max-w-xl font-display text-2xl font-bold sm:text-3xl">
              {d.cta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-muted">{d.cta.text}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href={whatsappLink(d.cta.whatsappPrefill)}
                external
                variant="whatsapp"
                size="lg"
              >
                <MessageCircle className="h-5 w-5" />
                {dict.meta.cta.whatsapp}
              </Button>
              <Button
                href={`mailto:${SITE.email}`}
                external
                variant="outline"
                size="lg"
              >
                <Mail className="h-5 w-5" />
                {dict.meta.labels.email}
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
