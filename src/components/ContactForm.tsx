"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import type { Route } from "next";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { href, routes } from "@/i18n/config";
import { whatsappLink, type Locale } from "@/lib/site";
import type { Dictionary } from "@/i18n/dictionaries";

export function ContactForm({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const t = dict.kontakt.form;
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(1, t.required),
        company: z.string().optional(),
        email: z
          .string()
          .min(1, t.required)
          .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, t.invalidEmail),
        phone: z.string().optional(),
        country: z.string().optional(),
        interest: z.string().min(1, t.required),
        quantity: z.string().optional(),
        message: z.string().min(1, t.required),
        consent: z.boolean().refine((v) => v === true, t.required),
        // Honeypot gegen Spam
        website: z.string().max(0).optional(),
      }),
    [t],
  );

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { interest: t.interestOptions[0] },
  });

  async function onSubmit(values: FormValues) {
    if (values.website) return; // Honeypot
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });
      if (!res.ok) throw new Error("bad status");
      setStatus("ok");
      reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="rounded-2xl bg-ink-3 p-8 text-center ring-1 ring-line">
        <CheckCircle2 className="mx-auto h-12 w-12 text-whatsapp" />
        <h3 className="mt-4 font-display text-2xl font-bold">
          {t.successTitle}
        </h3>
        <p className="mt-2 text-muted">{t.successText}</p>
      </div>
    );
  }

  const field =
    "w-full rounded-xl border border-line bg-ink px-4 py-3 text-white placeholder:text-muted/70 focus:border-accent focus:outline-none";
  const labelCls = "mb-1.5 block text-sm font-medium text-white/90";
  const errCls = "mt-1 text-xs text-accent";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot (visuell verborgen) */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
        {...register("website")}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="name">
            {t.name} *
          </label>
          <input id="name" className={field} {...register("name")} />
          {errors.name && <p className={errCls}>{errors.name.message}</p>}
        </div>
        <div>
          <label className={labelCls} htmlFor="company">
            {t.company}
          </label>
          <input id="company" className={field} {...register("company")} />
        </div>
        <div>
          <label className={labelCls} htmlFor="email">
            {t.email} *
          </label>
          <input
            id="email"
            type="email"
            className={field}
            {...register("email")}
          />
          {errors.email && <p className={errCls}>{errors.email.message}</p>}
        </div>
        <div>
          <label className={labelCls} htmlFor="phone">
            {t.phone}
          </label>
          <input id="phone" className={field} {...register("phone")} />
        </div>
        <div>
          <label className={labelCls} htmlFor="interest">
            {t.interest} *
          </label>
          <select id="interest" className={field} {...register("interest")}>
            {t.interestOptions.map((opt) => (
              <option key={opt} value={opt} className="bg-ink">
                {opt}
              </option>
            ))}
          </select>
          {errors.interest && (
            <p className={errCls}>{errors.interest.message}</p>
          )}
        </div>
        <div>
          <label className={labelCls} htmlFor="country">
            {t.country}
          </label>
          <input id="country" className={field} {...register("country")} />
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor="quantity">
          {t.quantity}
        </label>
        <input id="quantity" className={field} {...register("quantity")} />
      </div>

      <div>
        <label className={labelCls} htmlFor="message">
          {t.message} *
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder={t.messagePlaceholder}
          className={field}
          {...register("message")}
        />
        {errors.message && <p className={errCls}>{errors.message.message}</p>}
      </div>

      <label className="flex items-start gap-3 text-sm text-muted">
        <input
          type="checkbox"
          className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-accent)]"
          {...register("consent")}
        />
        <span>
          {t.consent}{" "}
          <Link
            href={href(locale, routes.datenschutz) as Route}
            className="text-accent underline"
          >
            {dict.meta.nav.datenschutz}
          </Link>
        </span>
      </label>
      {errors.consent && <p className={errCls}>{errors.consent.message}</p>}

      {status === "error" && (
        <div className="rounded-xl bg-accent/10 p-4 text-sm text-accent ring-1 ring-accent/30">
          {t.errorText}{" "}
          <a
            href={whatsappLink(dict.kontakt.channels.whatsappPrefill)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold underline"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 font-semibold text-accent-foreground transition-colors hover:bg-accent-600 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {isSubmitting ? t.submitting : t.submit}
      </button>
    </form>
  );
}
