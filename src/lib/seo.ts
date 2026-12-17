import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

/**
 * Canonical public origin. Preview deployments still point canonical/hreflang/OG
 * here; NEXT_PUBLIC_SITE_URL is an optional public override (never a secret).
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://matheusmori.com";

/** Title, description, canonical + hreflang alternates and Open Graph for one localized page. */
export function pageMeta(locale: Locale, route: string, title: string, description: string): Metadata {
  const path = (l: Locale) => "/" + l + (route && "/" + route);
  return {
    title,
    description,
    alternates: {
      canonical: path(locale),
      languages: { en: path("en"), "pt-BR": path("pt"), "x-default": path("en") },
    },
    openGraph: {
      title,
      description,
      url: path(locale),
      siteName: "Matheus Mori",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      type: "website",
      images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: "Matheus Mori — Samurai & Órbita" }],
    },
  };
}
