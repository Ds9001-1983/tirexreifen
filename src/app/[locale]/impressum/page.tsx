import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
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
  const d = getDictionary(locale).impressum;
  return {
    ...pageMeta({
      locale,
      slug: routes.impressum,
      title: d.title,
      description: d.title,
    }),
    robots: { index: false, follow: true },
  };
}

export default async function ImpressumPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const d = getDictionary(locale).impressum;

  return (
    <>
      <PageHero eyebrow="TIREX" title={d.title} />
      <Section tone="ink">
        <div className="mx-auto max-w-2xl space-y-8">
          {d.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-display text-lg font-bold">{s.heading}</h2>
              <div className="mt-2 space-y-1 text-muted">
                {s.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>
          ))}
          <p className="flex items-start gap-2 rounded-xl bg-ink-2 p-4 text-xs text-muted/70 ring-1 ring-line">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            {d.note}
          </p>
        </div>
      </Section>
    </>
  );
}
