import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://natanvalladao.com.br",
      lastModified: new Date("2026-11-26"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
