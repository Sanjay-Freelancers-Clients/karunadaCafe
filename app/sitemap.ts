import type { MetadataRoute } from "next";
import { cityPages } from "@/content/outlets";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/menu", "/gallery", "/franchise", "/contact", "/privacy", "/outlets", ...cityPages.map((c) => `/franchise/${c.slug}`)].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/franchise" ? 0.9 : path.startsWith("/franchise/") ? 0.8 : 0.7,
  }));
}
