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
    { url: `${site.url}/play`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${site.url}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    {
      url: `${site.url}/accessibility`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
