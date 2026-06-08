import { cn } from "@/lib/cn";

/** TIREX-Wortmarke (Platzhalter, bis ein echtes Logo vorliegt). */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display text-2xl font-extrabold tracking-tight leading-none",
        className,
      )}
      aria-label="TIREX"
    >
      <span className="text-white">TIRE</span>
      <span className="text-accent">X</span>
    </span>
  );
}
