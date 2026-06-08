"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Blendet seinen Inhalt beim Scrollen sanft ein (GSAP + ScrollTrigger).
 * GSAP wird dynamisch nach der Hydration geladen, damit es nicht im
 * kritischen Initial-Bundle liegt. Ohne JS / bei reduzierter Bewegung bleibt
 * der Inhalt sichtbar.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: React.ElementType;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }

    let kill = () => {};
    let cancelled = false;

    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !ref.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const anim = gsap.fromTo(
        ref.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
        },
      );
      kill = () => {
        anim.scrollTrigger?.kill();
        anim.kill();
      };
    })();

    return () => {
      cancelled = true;
      kill();
    };
  }, [delay]);

  return (
    <Tag ref={ref} className={cn("reveal", className)}>
      {children}
    </Tag>
  );
}
