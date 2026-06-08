"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/cn";

/**
 * Floating WhatsApp-Button (übernommen & aufgewertet von der Bestandsseite).
 * Öffnet auf Klick eine kleine Support-Karte und verlinkt mit vorausgefüllter
 * Nachricht auf wa.me.
 */
export function WhatsAppFab({
  prefill,
  labelOpen,
  labelClose,
  title,
  text,
  cta,
}: {
  prefill: string;
  labelOpen: string;
  labelClose: string;
  title: string;
  text: string;
  cta: string;
}) {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 transition-all duration-300",
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      {open && (
        <div className="w-72 overflow-hidden rounded-2xl bg-ink-2 shadow-2xl ring-1 ring-line">
          <div className="flex items-center gap-3 bg-whatsapp px-4 py-3 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
              <MessageCircle className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold leading-tight">{title}</p>
              <p className="text-[11px] leading-tight text-white/80">
                {SITE.name} Support
              </p>
            </div>
          </div>
          <div className="space-y-3 p-4">
            <p className="text-sm text-muted">{text}</p>
            <a
              href={whatsappLink(prefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-whatsapp font-semibold text-white transition-colors hover:bg-whatsapp-600"
            >
              <MessageCircle className="h-4 w-4" />
              {cta}
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? labelClose : labelOpen}
        aria-expanded={open}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-xl shadow-black/30 transition-transform hover:scale-105 hover:bg-whatsapp-600"
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-7 w-7" />
        )}
      </button>
    </div>
  );
}
