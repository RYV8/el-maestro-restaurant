import type { MetadataRoute } from "next";

import { SITE_CONFIG } from "@/lib/site";

/**
 * Public sitemap for the marketing routes. Legal pages (`mentions-legales`,
 * `confidentialite`) are intentionally excluded because they ship with
 * `noIndex` metadata. Add new public routes here when the catalogue grows.
 */
const ROUTES: Array<{
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}> = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/carte", priority: 0.9, changeFrequency: "weekly" },
  { path: "/ambiance", priority: 0.6, changeFrequency: "monthly" },
  { path: "/a-propos", priority: 0.5, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/reserver", priority: 0.9, changeFrequency: "monthly" },
  { path: "/reserver/whatsapp", priority: 0.6, changeFrequency: "yearly" },
  { path: "/reserver/formulaire", priority: 0.6, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_CONFIG.url}${path}`,
    lastModified,
    priority,
    changeFrequency,
  }));
}
