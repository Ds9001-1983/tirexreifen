import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Space_Grotesk } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import LenisProvider from "@/components/LenisProvider";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SITE, type Locale } from "@/lib/site";

const body = Geist({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "de");
  const isDe = locale === "de";
  const title = isDe
    ? "TIREX – Gebrauchtreifen-Export weltweit seit 1988"
    : "TIREX – Used tyre export worldwide since 1988";
  const description = dict.home.hero.subtitle;

  return {
    metadataBase: new URL(SITE.url),
    title: { default: title, template: `%s | ${SITE.name}` },
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { de: "/de", en: "/en", "x-default": "/de" },
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: isDe ? "de_DE" : "en_US",
      url: `${SITE.url}/${locale}`,
      title,
      description,
    },
    // Entwurf: ohne NEXT_PUBLIC_ALLOW_INDEXING=true noindex (passend zum X-Robots-Tag aus next.config.ts).
    robots:
      process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true"
        ? { index: true, follow: true }
        : { index: false, follow: false },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale as Locale);

  return (
    <html lang={locale} className={`${body.variable} ${display.variable}`}>
      <body className="flex min-h-screen flex-col">
        <LenisProvider>
          <Header locale={locale as Locale} dict={dict} />
          <main className="flex-1 pt-16 lg:pt-20">{children}</main>
          <Footer locale={locale as Locale} dict={dict} />
          <WhatsAppFab
            prefill={dict.kontakt.channels.whatsappPrefill}
            labelOpen={dict.meta.labels.openWhatsapp}
            labelClose={dict.meta.labels.close}
            title={dict.kontakt.channels.whatsappTitle}
            text={dict.kontakt.channels.whatsappText}
            cta={dict.meta.cta.whatsapp}
          />
        </LenisProvider>
      </body>
    </html>
  );
}
