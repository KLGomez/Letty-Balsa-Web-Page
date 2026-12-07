import type { Metadata } from "next";
import { type RouteSeoEntry, siteConfig } from "@/data/siteConfig";

const DEFAULT_SITE_URL = "https://lettybalsa.com";

/**
 * Resolves the canonical public site URL from NEXT_PUBLIC_SITE_URL,
 * normalizing missing protocols or trailing slashes.
 */
export function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const candidate = raw && raw.length > 0 ? raw : DEFAULT_SITE_URL;
  const withProtocol = /^https?:\/\//i.test(candidate)
    ? candidate
    : `https://${candidate}`;

  try {
    return new URL(withProtocol.replace(/\/+$/, ""));
  } catch {
    return new URL(DEFAULT_SITE_URL);
  }
}

export function buildRouteMetadata(route: RouteSeoEntry): Metadata {
  return {
    title: route.title,
    description: route.description,
    alternates: {
      canonical: route.canonical,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.seo.locale,
      url: route.canonical,
      siteName: siteConfig.brandName,
      title: route.title,
      description: route.description,
      images: [
        {
          url: siteConfig.media.lettyPortrait,
          alt: `${siteConfig.founderName} — ${siteConfig.roleTitle}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: route.title,
      description: route.description,
      images: [siteConfig.media.lettyPortrait],
    },
  };
}
