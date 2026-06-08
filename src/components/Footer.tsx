import Link from "next/link";
import type { Route } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Logo } from "@/components/Logo";
import { href, routes } from "@/i18n/config";
import { SITE, mapsLink, type Locale } from "@/lib/site";
import type { Dictionary } from "@/i18n/dictionaries";

export function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const f = dict.footer;
  const nav = dict.meta.nav;
  const l = dict.meta.labels;

  const col = (
    title: string,
    items: { label: string; slug: string }[],
  ) => (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {items.map((it) => (
          <li key={it.slug}>
            <Link
              href={href(locale, it.slug) as Route}
              className="text-sm text-muted transition-colors hover:text-white"
            >
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="border-t border-line bg-ink-2 text-white">
      <div className="container-x py-14">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted">{f.tagline}</p>
          </div>

          {col(f.colServices, [
            { label: nav.leistungen, slug: routes.leistungen },
            { label: nav.preise, slug: routes.preise },
            { label: nav.faq, slug: routes.faq },
          ])}

          {col(f.colCompany, [
            { label: nav.ueberUns, slug: routes.ueberUns },
            { label: nav.team, slug: routes.team },
            { label: nav.blog, slug: routes.blog },
            { label: nav.jobs, slug: routes.jobs },
          ])}

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {f.colContact}
            </h3>
            <ul className="space-y-3 text-sm text-muted">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a
                  href={mapsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {SITE.street}, {SITE.postalCode} {SITE.city} {SITE.district}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a
                  href={SITE.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  {l.monFri} {SITE.hours.monFri.open}–{SITE.hours.monFri.close}
                  <br />
                  {l.sat} {SITE.hours.sat.open}–{SITE.hours.sat.close}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {SITE.foundingYear}–2026 {SITE.legalName}. {f.rights}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link
              href={href(locale, routes.impressum) as Route}
              className="transition-colors hover:text-white"
            >
              {nav.impressum}
            </Link>
            <Link
              href={href(locale, routes.datenschutz) as Route}
              className="transition-colors hover:text-white"
            >
              {nav.datenschutz}
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted/70">{f.madeBy}</p>
      </div>
    </footer>
  );
}
