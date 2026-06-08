import Image from "next/image";
import { MessageCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Section";
import { href, routes } from "@/i18n/config";
import { whatsappLink, type Locale } from "@/lib/site";
import type { Dictionary } from "@/i18n/dictionaries";

export function HomeHero({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const h = dict.home.hero;

  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {/* Hintergrundbild + Verläufe */}
      <Image
        src="/img/hero.jpg"
        alt=""
        fill
        priority
        quality={60}
        sizes="100vw"
        className="-z-10 object-cover opacity-45"
      />
      <div
        className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/85 to-ink/40"
        aria-hidden
      />
      <div
        className="absolute inset-0 -z-10 bg-linear-to-t from-ink to-transparent"
        aria-hidden
      />

      <div className="container-x relative flex min-h-[88vh] flex-col justify-center py-24">
        <div className="max-w-2xl">
          <Eyebrow>{h.eyebrow}</Eyebrow>
          <h1 className="mt-5 whitespace-pre-line font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            {h.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">
            {h.subtitle}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={href(locale, routes.kontakt)} size="lg">
              {h.ctaPrimary}
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              href={whatsappLink(h.whatsappPrefill)}
              external
              variant="whatsapp"
              size="lg"
            >
              <MessageCircle className="h-5 w-5" />
              {h.ctaWhatsapp}
            </Button>
          </div>
          <p className="mt-7 inline-flex items-center gap-2 text-sm text-muted">
            <ShieldCheck className="h-4 w-4 text-accent" />
            {dict.home.why.points[1].title} · {dict.home.why.points[2].title}
          </p>
        </div>
      </div>
    </section>
  );
}
