"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Route } from "next";
import { locales } from "@/i18n/config";
import type { Locale } from "@/lib/site";
import { cn } from "@/lib/cn";

/** Wechselt die Sprache und behält den aktuellen Pfad bei. */
export function LanguageSwitcher({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const pathname = usePathname() || `/${locale}`;

  function swap(target: Locale): string {
    const parts = pathname.split("/");
    // parts[0] === "" , parts[1] === aktuelles Locale
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  }

  return (
    <div className={cn("flex items-center gap-1 text-sm", className)}>
      {locales.map((loc, i) => (
        <span key={loc} className="flex items-center">
          {i > 0 && <span className="px-1 text-muted">/</span>}
          <Link
            href={swap(loc) as Route}
            hrefLang={loc}
            aria-current={loc === locale ? "true" : undefined}
            className={cn(
              "font-semibold uppercase transition-colors",
              loc === locale
                ? "text-accent"
                : "text-muted hover:text-white",
            )}
          >
            {loc}
          </Link>
        </span>
      ))}
    </div>
  );
}
