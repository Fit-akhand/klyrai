import type { MetadataRoute } from "next";
import { BRAND } from "./brand";

// A fixed date: update it when the page content meaningfully changes.
const LAST_UPDATED = "2026-12-22";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `https://${BRAND.domain}`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
