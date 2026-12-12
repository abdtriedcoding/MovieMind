import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/lib/categories";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://movie-mind.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    ...CATEGORIES.map((category) => ({
      url: `${SITE_URL}/?category=${category.slug}`,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
  ];
}
