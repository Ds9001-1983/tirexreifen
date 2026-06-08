import { NextRequest, NextResponse } from "next/server";

/**
 * Nimmt Anfragen aus dem Kontaktformular entgegen.
 *
 * Hinweis: Aktuell wird die Anfrage serverseitig validiert und protokolliert.
 * Für den Live-Betrieb hier einen E-Mail-Versand anbinden (z. B. Resend) –
 * der API-Key gehört in eine Umgebungsvariable, nicht in den Code.
 */
export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    // Honeypot: gefülltes verstecktes Feld => stiller Abbruch
    if (typeof data.website === "string" && data.website.length > 0) {
      return NextResponse.json({ ok: true });
    }

    const required = ["name", "email", "interest", "message"] as const;
    for (const key of required) {
      if (!data[key] || typeof data[key] !== "string") {
        return NextResponse.json(
          { ok: false, error: "missing_fields" },
          { status: 400 },
        );
      }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return NextResponse.json(
        { ok: false, error: "invalid_email" },
        { status: 400 },
      );
    }

    // TODO(Live): hier E-Mail an info@tirexreifen.de versenden.
    console.info("[kontakt] Neue Anfrage", {
      name: data.name,
      email: data.email,
      interest: data.interest,
      country: data.country,
      locale: data.locale,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "bad_request" },
      { status: 400 },
    );
  }
}
