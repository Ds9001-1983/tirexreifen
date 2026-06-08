import type { Metadata } from "next";
import { Check, Info, MessageCircle, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import Reveal from "@/components/Reveal";
import { getDictionary } from "@/i18n/dictionaries";
import { href, routes } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { whatsappLink, type Locale } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale).preise;
  return pageMeta({
    locale,
    slug: routes.preise,
    title: d.hero.title,
    description: d.hero.subtitle,
  });
}

export default async function PreisePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const d = dict.preise;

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
            <div className="rounded-2xl bg-ink-2 p-7 ring-1 ring-line">
              <h2 className="font-display text-2xl font-bold">
                {d.need.title}
              </h2>
              <ul className="mt-6 space-y-3">
                {d.need.items.map((it) => (
                  <li key={it} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <span className="text-white/90">{it}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-5 flex items-start gap-2 text-sm text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {d.note}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-center rounded-3xl bg-linear-to-br from-ink-3 to-ink-2 p-8 ring-1 ring-accent/30 sm:p-10">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                {d.cta.title}
              </h2>
              <p className="mt-4 text-muted">{d.cta.text}</p>
              <div className="mt-7 flex flex-col gap-3">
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
                  href={href(locale, routes.kontakt)}
                  variant="primary"
                  size="lg"
                >
                  {dict.meta.cta.quote}
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
