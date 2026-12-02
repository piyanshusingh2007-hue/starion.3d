import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://starion.site", lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: "https://starion.site", lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];
}