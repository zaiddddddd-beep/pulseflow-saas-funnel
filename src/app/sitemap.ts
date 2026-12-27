import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://pulseflow.example.com";
  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date("2026-01-15"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
