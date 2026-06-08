import { cn } from "@/lib/cn";

/** Standard-Sektion mit konsistentem vertikalem Rhythmus und Farbton. */
export function Section({
  children,
  tone = "ink",
  className,
  id,
}: {
  children: React.ReactNode;
  tone?: "ink" | "ink-2" | "paper";
  className?: string;
  id?: string;
}) {
  const tones = {
    ink: "bg-ink text-white",
    "ink-2": "bg-ink-2 text-white",
    paper: "bg-paper text-ink",
  } as const;

  return (
    <section
      id={id}
      className={cn("py-20 sm:py-24 lg:py-28", tones[tone], className)}
    >
      <div className="container-x">{children}</div>
    </section>
  );
}

/** Kleiner überschrift-Eyebrow im Markenstil. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent",
        className,
      )}
    >
      <span className="h-px w-6 bg-accent" aria-hidden />
      {children}
    </span>
  );
}
