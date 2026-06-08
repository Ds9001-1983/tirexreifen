import type { Metadata } from "next";
import { MessageCircle, Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CTASection } from "@/components/CTASection";
import { Button } from "@/components/ui/Button";
import Reveal from "@/components/Reveal";
import { getDictionary } from "@/i18n/dictionaries";
import { routes } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { whatsappLink, type Locale } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale).leistungen;
  return pageMeta({
    locale,
    slug: routes.leistungen,
    title: d.hero.title,
    description: d.hero.subtitle,
  });
}

export default async function LeistungenPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const d = dict.leistungen;

  return (
    <>
      <PageHero
        eyebrow={d.hero.eyebrow}
        title={d.hero.title}
        subtitle={d.hero.subtitle}
      />

      <Section tone="ink">
        <div className="space-y-6">
          {d.services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 0.05}>
              <div className="grid gap-8 rounded-3xl bg-ink-2 p-8 ring-1 ring-line sm:p-10 lg:grid-cols-[1.1fr_1fr]">
                <div>
                  <h2 className="font-display text-2xl font-bold sm:text-3xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-muted">{s.lead}</p>
                  <Button
                    href={whatsappLink(s.whatsappPrefill)}
                    external
                    variant="whatsapp"
                    className="mt-6"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {dict.meta.cta.whatsapp}
                  </Button>
                </div>
                <ul className="grid content-start gap-3">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                      <span className="text-white/90">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Qualitätsklassen */}
      <Section tone="ink-2">
        <Reveal>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            {d.classes.title}
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {d.classes.items.map((c, i) => (
            <Reveal key={c.tag} delay={i * 0.08}>
              <div className="h-full rounded-2xl bg-ink-3 p-7 ring-1 ring-line">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent font-display text-2xl font-bold text-accent-foreground">
                  {c.tag}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">
                  {c.title}
                </h3>
                <p className="mt-3 text-muted">{c.text}</p>
              </div>
            </Reveal>
          ))}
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
