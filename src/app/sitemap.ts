import type { MetadataRoute } from "next";

import { isWaitlistMode } from "@/config/site-mode";
import { siteConfig } from "@/config/site";

const ROUTES = ["", "/about", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return (
    isWaitlistMode() ? ["", "/contact", "/privacy", "/terms"] : ROUTES
  ).map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
