import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CTASection } from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { getDictionary } from "@/i18n/dictionaries";
import { routes } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { type Locale } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale).team;
  return pageMeta({
    locale,
    slug: routes.team,
    title: d.hero.title,
    description: d.hero.subtitle,
  });
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const d = dict.team;

  return (
    <>
      <PageHero
        eyebrow={d.hero.eyebrow}
        title={d.hero.title}
        subtitle={d.hero.subtitle}
      />

      <Section tone="ink">
        <Reveal>
          <p className="max-w-2xl text-lg text-muted">{d.intro}</p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {d.members.map((m, i) => {
            const initials = m.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();
            return (
              <Reveal key={m.name} delay={i * 0.08}>
                <div className="h-full rounded-2xl bg-ink-2 p-7 ring-1 ring-line">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 font-display text-xl font-bold text-accent">
                    {initials}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold">
                    {m.name}
                  </h3>
                  <p className="text-sm text-accent">{m.role}</p>
                  <p className="mt-3 text-sm text-muted">{m.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-8 flex items-start gap-2 text-sm text-muted/70">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          {d.note}
        </p>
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
