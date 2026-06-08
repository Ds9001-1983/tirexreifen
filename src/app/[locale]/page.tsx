import Link from "next/link";
import type { Route } from "next";
import {
  Globe2,
  Layers,
  Recycle,
  ArrowRight,
  Award,
  ShieldCheck,
  Truck,
  MessageCircle,
} from "lucide-react";
import { HomeHero } from "@/components/HomeHero";
import { Section, Eyebrow } from "@/components/ui/Section";
import { CTASection } from "@/components/CTASection";
import { BrandMarquee } from "@/components/BrandMarquee";
import { Button } from "@/components/ui/Button";
import Reveal from "@/components/Reveal";
import { JsonLd, localBusinessSchema } from "@/components/JsonLd";
import { getDictionary } from "@/i18n/dictionaries";
import { href, routes } from "@/i18n/config";
import { type Locale } from "@/lib/site";

const serviceIcons = [Globe2, Layers, Recycle];
const whyIcons = [Award, ShieldCheck, Truck, MessageCircle];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const h = dict.home;

  return (
    <>
      <JsonLd data={localBusinessSchema(locale)} />
      <HomeHero locale={locale} dict={dict} />

      {/* Kennzahlen */}
      <div className="border-y border-line bg-ink-2">
        <div className="container-x grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4">
          {h.stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl font-bold text-accent sm:text-5xl">
                {s.value}
              </div>
              <div className="mt-1 text-sm text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Intro */}
      <Section tone="ink">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>{dict.meta.nav.ueberUns}</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              {h.intro.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-muted">{h.intro.text}</p>
            <Button
              href={href(locale, routes.ueberUns)}
              variant="ghost"
              className="mt-5 px-0"
            >
              {dict.meta.cta.more}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>
      </Section>

      {/* Leistungen */}
      <Section tone="ink-2">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">{h.services.title}</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
            {h.services.subtitle}
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {h.services.items.map((item, i) => {
            const Icon = serviceIcons[i] ?? Globe2;
            return (
              <Reveal key={item.slug} delay={i * 0.08}>
                <div className="group flex h-full flex-col rounded-2xl bg-ink-3 p-7 ring-1 ring-line transition-colors hover:ring-accent/40">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-muted">{item.text}</p>
                  <Link
                    href={href(locale, routes.leistungen) as Route}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
                  >
                    {dict.meta.cta.more}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Qualitätsprozess */}
      <Section tone="ink">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">{dict.meta.nav.leistungen}</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
            {h.process.title}
          </h2>
          <p className="mt-4 text-muted">{h.process.subtitle}</p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {h.process.steps.map((step, i) => (
            <Reveal key={step.title} delay={(i % 3) * 0.08}>
              <div className="flex h-full gap-4 rounded-2xl bg-ink-2 p-6 ring-1 ring-line">
                <span className="font-display text-2xl font-bold text-accent/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{step.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Warum TIREX */}
      <Section tone="ink-2">
        <Reveal>
          <Eyebrow>{h.why.title}</Eyebrow>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {h.why.points.map((p, i) => {
            const Icon = whyIcons[i] ?? Award;
            return (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border-t-2 border-accent/60 bg-ink-3 p-6">
                  <Icon className="h-7 w-7 text-accent" />
                  <h3 className="mt-4 font-display text-lg font-semibold">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{p.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Marken */}
      <Section tone="ink">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            {h.brands.title}
          </h2>
          <p className="mt-3 text-muted">{h.brands.subtitle}</p>
        </Reveal>
        <div className="mt-10">
          <BrandMarquee />
        </div>
      </Section>

      <CTASection
        locale={locale}
        dict={dict}
        title={h.finalCta.title}
        text={h.finalCta.text}
        whatsappPrefill={h.finalCta.whatsappPrefill}
      />
    </>
  );
}
