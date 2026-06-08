import { SITE } from "@/lib/site";

/** Seriöse Marken-Textleiste (statt KI-gefälschter Logos). */
export function BrandMarquee() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12">
      {SITE.brands.map((brand) => (
        <span
          key={brand}
          className="font-display text-lg font-semibold tracking-wide text-white/55 transition-colors hover:text-white sm:text-xl"
        >
          {brand}
        </span>
      ))}
    </div>
  );
}
