import type { MetadataRoute } from "next";

import { isWaitlistMode } from "@/config/site-mode";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: isWaitlistMode()
        ? [
            "/features",
            "/how-it-works",
            "/about",
            "/guides",
            "/updates",
            "/careers",
            "/app/",
          ]
        : ["/app/"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
