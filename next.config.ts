import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The root layout lives under [locale] (so <html lang> matches the page); this 404s unmatched URLs.
  experimental: { globalNotFound: true },
  // ADR-001: English is the default locale.
  redirects: async () => [{ source: "/", destination: "/en", permanent: false }],
};

export default nextConfig;
