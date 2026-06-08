import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hrefs werden dynamisch aus locale + slug gebaut; getippte Routen würden
  // dabei nur stören. Broken Links verhindern wir zentral über i18n/config.
  typedRoutes: false,
  // Eindeutiger Projekt-Root (es liegen Lockfiles in übergeordneten Ordnern).
  turbopack: { root: import.meta.dirname },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
