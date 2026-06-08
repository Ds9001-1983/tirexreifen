import Link from "next/link";
import type { Route } from "next";
import { de } from "@/content/de";

// Hinweis: not-found erhält keine params; wir zeigen die deutsche Fassung
// (das Locale-Layout liefert weiterhin Header/Footer in passender Sprache).
export default function NotFound() {
  const d = de.notFound;
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <span className="font-display text-7xl font-bold text-accent">404</span>
      <h1 className="mt-4 font-display text-2xl font-bold">{d.title}</h1>
      <p className="mt-3 max-w-md text-muted">{d.text}</p>
      <Link
        href={"/de" as Route}
        className="mt-8 inline-flex h-11 items-center rounded-full bg-accent px-6 font-semibold text-accent-foreground"
      >
        {d.cta}
      </Link>
    </div>
  );
}
