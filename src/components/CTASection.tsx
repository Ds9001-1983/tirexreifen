import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { href, routes } from "@/i18n/config";
import { SITE, whatsappLink, type Locale } from "@/lib/site";
import type { Dictionary } from "@/i18n/dictionaries";

/** Wiederverwendbarer Anfrage-CTA-Block für das Ende jeder Seite. */
export function CTASection({
  locale,
  dict,
  title,
  text,
  whatsappPrefill,
}: {
  locale: Locale;
  dict: Dictionary;
  title: string;
  text: string;
  whatsappPrefill: string;
}) {
  return (
    <section className="bg-ink py-20 sm:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-ink-2 px-6 py-12 ring-1 ring-line sm:px-12 sm:py-16">
          <div
            className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
            aria-hidden
          />
          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">{text}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href={whatsappLink(whatsappPrefill)}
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
              <Button href={SITE.phoneHref} external variant="outline" size="lg">
                <Phone className="h-5 w-5" />
                {dict.meta.cta.call}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
