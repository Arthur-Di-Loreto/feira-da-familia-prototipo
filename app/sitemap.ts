import type { MetadataRoute } from "next";
import { feirantes } from "@/lib/feirantes";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/feirantes`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/melhorias`, changeFrequency: "monthly", priority: 0.5 },
    ...feirantes.map((f) => ({
      url: `${SITE_URL}/feirantes/${f.slug}/cardapio`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
