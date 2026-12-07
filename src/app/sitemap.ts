import type { MetadataRoute } from "next";
import { content, privacy } from "@/content";
import { SITE_URL, caseHref } from "@/lib/client/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = privacy.updatedAt;
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly") => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    entry("/", 1, "weekly"),
    entry("/casos", 0.8, "weekly"),
    ...content.cases.items.map((c) => entry(caseHref(c.slug), 0.6, "monthly")),
    entry("/agendar", 0.9, "monthly"),
    entry("/aviso-de-privacidad", 0.2, "yearly"),
  ];
}
