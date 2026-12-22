import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

/** Public site URL, configured per environment. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const ogImage = `${siteUrl}/og-image.jpg`;
export const ogImageAlt =
  "JAI SIYA RAM TRANSPORT SERVICE — moving businesses forward across every mile in India";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Use the full brand title instead of applying the root title template. */
  absoluteTitle?: boolean;
};

/** Shared SEO metadata with canonical, Open Graph and Twitter tags. */
export function createMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle = false,
}: PageMetaInput): Metadata {
  const url = path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`;
  const fullTitle = `${title} | ${siteConfig.name}`;

  return {
    title: absoluteTitle ? { absolute: fullTitle } : title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_IN",
      images: [{ url: ogImage, width: 1200, height: 630, alt: ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
