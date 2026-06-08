import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { CTASection } from "@/components/CTASection";
import { JsonLd, faqSchema } from "@/components/JsonLd";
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
  const d = getDictionary(locale).faq;
  return pageMeta({
    locale,
    slug: routes.faq,
    title: d.hero.title,
    description: d.hero.subtitle,
  });
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const d = dict.faq;

  return (
    <>
      <JsonLd data={faqSchema(d.items)} />
      <PageHero
        eyebrow={d.hero.eyebrow}
        title={d.hero.title}
        subtitle={d.hero.subtitle}
      />

      <Section tone="ink">
        <div className="mx-auto max-w-3xl">
          <Accordion items={d.items} />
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
