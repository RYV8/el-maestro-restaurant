import type { Metadata } from "next";

import { SITE_CONFIG } from "@/lib/site";

type BuildMetadataInput = {
  title?: string;
  description?: string;
  /** Path relative to site root, including leading `/`. */
  path?: string;
  /** Override OG image (absolute path under /public or fully qualified URL). */
  image?: string;
  /** If true, instruct crawlers to skip this page (legal / staging pages). */
  noIndex?: boolean;
};

/**
 * Produce a typed `Metadata` object with sensible defaults for every page.
 *
 * Centralising here ensures `metadataBase`, canonical URL, Open Graph and
 * Twitter Card stay coherent across the 9+ pages introduced in Phase 2. The
 * default OG/Twitter image is auto-detected by Next App Router from the
 * `src/app/opengraph-image.png` and `src/app/twitter-image.png` special files,
 * so we only inject `images` here when the caller passes an explicit override.
 */
export function buildMetadata({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
}: BuildMetadataInput = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${SITE_CONFIG.name}`
    : `${SITE_CONFIG.name} | Restaurant lounge à Abomey-Calavi`;
  const desc = description ?? SITE_CONFIG.description;
  const canonical = path.startsWith("http") ? path : `${SITE_CONFIG.url}${path}`;

  const openGraph: NonNullable<Metadata["openGraph"]> = {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: canonical,
    siteName: SITE_CONFIG.name,
    title: fullTitle,
    description: desc,
  };
  const twitter: NonNullable<Metadata["twitter"]> = {
    card: "summary_large_image",
    title: fullTitle,
    description: desc,
  };
  if (image) {
    openGraph.images = [{ url: image, width: 1200, height: 630, alt: SITE_CONFIG.legalName }];
    twitter.images = [image];
  }

  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title: fullTitle,
    description: desc,
    alternates: { canonical },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph,
    twitter,
  };
}
