import type { MetadataRoute } from "next";
import { getAllDocs } from "@/lib/docs";
import { recordMetric } from "@/lib/observability";

const BASE_URL = "https://thrdi.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const docs = getAllDocs();
  const now = new Date();
  recordMetric("sitemap.generated", 1, { outcome: "success" });
  return [
    { url: BASE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...docs.map((doc) => ({
      url: `${BASE_URL}/docs/${doc.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
