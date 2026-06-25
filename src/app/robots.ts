import type { MetadataRoute } from "next";

import { siteConfig } from "@/data/siteConfig";

/**
 * Robots configuration for Manala & Co Incorporated.
 * All public content is indexable; the /api/ namespace is disallowed.
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
