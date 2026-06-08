import type { Metadata } from "next";
import { MessageCircle, Phone, Mail, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd, localBusinessSchema } from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import { getDictionary } from "@/i18n/dictionaries";
import { routes } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { SITE, whatsappLink, mapsEmbed, mapsLink, type Locale } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale).kontakt;
  return pageMeta({
    locale,
    slug: routes.kontakt,
    title: d.hero.title,
    description: d.hero.subtitle,
  });
}

export default async function KontaktPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const d = dict.kontakt;
  const l = dict.meta.labels;

  const channels = [
    {
      icon: MessageCircle,
      title: d.channels.whatsappTitle,
      text: d.channels.whatsappText,
      href: whatsappLink(d.channels.whatsappPrefill),
      value: SITE.phoneDisplay,
      external: true,
      accent: "whatsapp" as const,
    },
    {
      icon: Phone,
      title: d.channels.phoneTitle,
      text: d.channels.phoneText,
      href: SITE.phoneHref,
      value: SITE.phoneDisplay,
      external: false,
      accent: "accent" as const,
    },
    {
      icon: Mail,
      title: d.channels.emailTitle,
      text: d.channels.emailText,
      href: `mailto:${SITE.email}`,
      value: SITE.email,
      external: false,
      accent: "accent" as const,
    },
  ];

  return (
    <>
      <JsonLd data={localBusinessSchema(locale)} />
      <PageHero
        eyebrow={d.hero.eyebrow}
        title={d.hero.title}
        subtitle={d.hero.subtitle}
      />

      {/* Kanäle */}
      <Section tone="ink">
        <div className="grid gap-5 md:grid-cols-3">
          {channels.map((c) => (
            <a
              key={c.title}
              href={c.href}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noopener noreferrer" : undefined}
              className="group rounded-2xl bg-ink-2 p-6 ring-1 ring-line transition-colors hover:ring-accent/40"
            >
              <span
                className={
                  c.accent === "whatsapp"
                    ? "flex h-12 w-12 items-center justify-center rounded-xl bg-whatsapp/15 text-whatsapp"
                    : "flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent"
                }
              >
                <c.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">{c.text}</p>
              <p className="mt-3 font-medium text-white">{c.value}</p>
            </a>
          ))}
        </div>
      </Section>

      {/* Formular + Infos */}
      <Section tone="ink-2">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              {d.form.title}
            </h2>
            <div className="mt-7">
              <ContactForm locale={locale} dict={dict} />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-6">
              <div className="rounded-2xl bg-ink-3 p-6 ring-1 ring-line">
                <h3 className="font-display text-lg font-bold">
                  {l.address}
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-muted">
                  <li className="flex gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <a
                      href={mapsLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      {SITE.street}
                      <br />
                      {SITE.postalCode} {SITE.city} {SITE.district}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-accent" />
                    <a href={SITE.phoneHref} className="hover:text-white">
                      {SITE.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-accent" />
                    <a
                      href={`mailto:${SITE.email}`}
                      className="hover:text-white"
                    >
                      {SITE.email}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-ink-3 p-6 ring-1 ring-line">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                  <Clock className="h-5 w-5 text-accent" />
                  {l.hours}
                </h3>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted">{l.monFri}</dt>
                    <dd>
                      {SITE.hours.monFri.open} – {SITE.hours.monFri.close}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">{l.sat}</dt>
                    <dd>
                      {SITE.hours.sat.open} – {SITE.hours.sat.close}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">{l.sun}</dt>
                    <dd className="text-muted">{l.closed}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Karte */}
      <section aria-label={d.mapTitle} className="bg-ink">
        <div className="container-x pb-20">
          <h2 className="mb-6 font-display text-2xl font-bold">{d.mapTitle}</h2>
          <div className="overflow-hidden rounded-2xl ring-1 ring-line">
            <iframe
              title={d.mapTitle}
              src={mapsEmbed()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full border-0 grayscale"
            />
          </div>
        </div>
      </section>
    </>
  );
}
