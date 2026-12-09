import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    ...site.nav.map(({ href }) => ({
      url: `${site.url}${href}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
