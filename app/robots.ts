import type { MetadataRoute } from "next";
import { BRAND } from "./brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `https://${BRAND.domain}/sitemap.xml`,
    host: `https://${BRAND.domain}`,
  };
}
