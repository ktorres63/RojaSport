import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();

  return [
    {
      url: `${base}/`,
      lastModified: "2026-12-02",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${base}/catalog`,
      lastModified: "2026-12-02",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...products.map((product) => ({
      url: `${base}/catalog/${product.slug}`,
      lastModified: "2026-12-02",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
