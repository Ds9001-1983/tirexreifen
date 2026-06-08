import Link from "next/link";
import type { Route } from "next";

// Globaler Fallback für Pfade außerhalb der Locale-Segmente.
// Eigenständig mit <html>/<body>, da hier kein Locale-Layout greift.
export default function GlobalNotFound() {
  return (
    <html lang="de">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0e0f12",
          color: "#fff",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
          gap: "1rem",
          padding: "2rem",
        }}
      >
        <h1 style={{ fontSize: "2rem", margin: 0 }}>404 – Seite nicht gefunden</h1>
        <p style={{ color: "#a2a8b4", margin: 0 }}>
          Page not found.
        </p>
        <Link
          href={"/de" as Route}
          style={{
            marginTop: "0.5rem",
            background: "#f5a524",
            color: "#0e0f12",
            padding: "0.65rem 1.5rem",
            borderRadius: "999px",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Zur Startseite / To homepage
        </Link>
      </body>
    </html>
  );
}
