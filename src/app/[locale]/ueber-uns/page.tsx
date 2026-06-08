import type { Metadata } from "next";
import { Quote, ShieldCheck, Globe2, Handshake, Leaf } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CTASection } from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { getDictionary } from "@/i18n/dictionaries";
import { routes } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { type Locale } from "@/lib/site";

const valueIcons = [Handshake, ShieldCheck, Globe2, Leaf];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale).ueberUns;
  return pageMeta({
    locale,
    slug: routes.ueberUns,
    title: d.hero.title,
    description: d.hero.subtitle,
  });
}

export default async function UeberUnsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const d = dict.ueberUns;
  const initials = d.founder.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={d.hero.eyebrow}
        title={d.hero.title}
        subtitle={d.hero.subtitle}
      />

      {/* Geschichte */}
      <Section tone="ink">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              {d.story.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-4 text-lg text-muted">
              {d.story.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Gründer */}
      <Section tone="ink-2">
        <Reveal>
          <div className="grid items-center gap-8 rounded-3xl bg-ink-3 p-8 ring-1 ring-line sm:p-12 lg:grid-cols-[auto_1fr]">
            <div className="flex flex-col items-center text-center">
              <span className="flex h-28 w-28 items-center justify-center rounded-full bg-accent font-display text-4xl font-bold text-accent-foreground">
                {initials}
              </span>
              <p className="mt-4 font-display text-lg font-bold">
                {d.founder.name}
              </p>
              <p className="text-sm text-accent">{d.founder.role}</p>
              <p className="mt-2 text-xs text-muted/70">{d.founder.photoNote}</p>
            </div>
            <blockquote className="relative">
              <Quote className="h-8 w-8 text-accent/50" />
              <p className="mt-3 font-display text-xl font-medium leading-relaxed sm:text-2xl">
                {d.founder.quote}
              </p>
            </blockquote>
          </div>
        </Reveal>
      </Section>

      {/* Werte */}
      <Section tone="ink">
        <Reveal>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            {d.values.title}
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {d.values.items.map((v, i) => {
            const Icon = valueIcons[i] ?? Handshake;
            return (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl bg-ink-2 p-6 ring-1 ring-line">
                  <Icon className="h-7 w-7 text-accent" />
                  <h3 className="mt-4 font-display text-lg font-semibold">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{v.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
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
