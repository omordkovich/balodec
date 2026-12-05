import type { MetadataRoute } from "next";
import { getPages, getSiteProfile } from "@/application/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteProfile();
  return getPages().map((page) => ({
    url: new URL(page.path, site.url).toString(),
    changeFrequency: page.changeFrequency,
    priority: page.sitemapPriority,
  }));
}
