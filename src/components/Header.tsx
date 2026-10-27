"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Route } from "next";
import { Menu, X, MessageCircle } from "lucide-react";
import { Logo } from "@/components/Logo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Button } from "@/components/ui/Button";
import { href, routes } from "@/i18n/config";
import { whatsappLink, type Locale } from "@/lib/site";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/i18n/dictionaries";

const PRIMARY = [
  "leistungen",
  "preise",
  "ueberUns",
  "team",
  "faq",
  "kontakt",
] as const;

const ALL = [
  "home",
  "leistungen",
  "preise",
  "ueberUns",
  "team",
  "faq",
  "blog",
  "jobs",
  "kontakt",
] as const;

const slugMap: Record<string, string> = {
  home: routes.home,
  leistungen: routes.leistungen,
  preise: routes.preise,
  ueberUns: routes.ueberUns,
  team: routes.team,
  faq: routes.faq,
  blog: routes.blog,
  jobs: routes.jobs,
  kontakt: routes.kontakt,
};

export function Header({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const nav = dict.meta.nav;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  // Menü bei Seitenwechsel schließen (State beim Rendern anpassen statt im Effect)
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled || open
          ? "border-b border-line bg-ink/95 backdrop-blur"
          : "border-b border-transparent",
      )}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link href={href(locale) as Route} aria-label="TIREX">
          <Logo />
        </Link>

        {/* Desktop-Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {PRIMARY.map((key) => {
            const path = href(locale, slugMap[key]);
            const active = pathname === path;
            return (
              <Link
                key={key}
                href={path as Route}
                className={cn(
                  "text-sm font-medium transition-colors",
                  active ? "text-accent" : "text-white/80 hover:text-white",
                )}
              >
                {nav[key as keyof typeof nav]}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher locale={locale} />
          <Button
            href={whatsappLink(dict.home.hero.whatsappPrefill)}
            external
            variant="whatsapp"
            size="md"
          >
            <MessageCircle className="h-4 w-4" />
            {dict.meta.cta.whatsapp}
          </Button>
          <Button href={href(locale, routes.kontakt)} variant="primary">
            {dict.meta.cta.quote}
          </Button>
        </div>

        {/* Mobile-Toggle */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white lg:hidden"
          aria-label={open ? dict.meta.labels.close : dict.meta.labels.menu}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile-Menü */}
      {open && (
        <div className="lg:hidden">
          <nav className="container-x flex flex-col gap-1 pb-6 pt-2">
            {ALL.map((key) => {
              const path = href(locale, slugMap[key]);
              const active = pathname === path;
              return (
                <Link
                  key={key}
                  href={path as Route}
                  className={cn(
                    "rounded-xl px-3 py-3 text-lg font-medium transition-colors",
                    active
                      ? "bg-ink-3 text-accent"
                      : "text-white/90 hover:bg-ink-2",
                  )}
                >
                  {nav[key as keyof typeof nav]}
                </Link>
              );
            })}
            <div className="mt-4 flex items-center justify-between">
              <LanguageSwitcher locale={locale} />
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3">
              <Button
                href={whatsappLink(dict.home.hero.whatsappPrefill)}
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
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
