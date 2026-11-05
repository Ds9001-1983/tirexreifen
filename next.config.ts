import type { NextConfig } from "next";

const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

// Entwurf: noindex überall, bis NEXT_PUBLIC_ALLOW_INDEXING=true gesetzt ist. Danach nur noch auf Nebenadressen.
function noindexRules() {
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "true") {
    return [{ source: "/:path*", headers: noindex }];
  }
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) return [];
  // Next.js verankert den Host-Wert als Regex (^…$), deshalb Punkte escapen.
  const host = new URL(siteUrl).hostname.replace(/\./g, "\\.");
  return [
    {
      source: "/:path*",
      missing: [{ type: "host" as const, value: host }],
      headers: noindex,
    },
  ];
}

const nextConfig: NextConfig = {
  // Hrefs werden dynamisch aus locale + slug gebaut; getippte Routen würden
  // dabei nur stören. Broken Links verhindern wir zentral über i18n/config.
  typedRoutes: false,
  // Eindeutiger Projekt-Root (es liegen Lockfiles in übergeordneten Ordnern).
  turbopack: { root: import.meta.dirname },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return noindexRules();
  },
};

export default nextConfig;
