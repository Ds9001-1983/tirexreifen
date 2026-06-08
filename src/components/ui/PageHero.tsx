import { Eyebrow } from "@/components/ui/Section";
import Reveal from "@/components/Reveal";

/** Schlanker Seiten-Hero für Unterseiten. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink-2 pb-14 pt-16 sm:pb-16 sm:pt-20">
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />
      <div className="container-x relative">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.08] sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-lg text-muted">{subtitle}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
