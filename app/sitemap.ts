import type { MetadataRoute } from "next";
import { services, specialties } from "@/lib/content";
import { listPosts } from "@/lib/store";
import { absUrl } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const statics: [string, number][] = [["/", 1], ["/about", 0.8], ["/services", 0.9], ["/specialty", 0.9], ["/ai-marketing", 0.9], ["/process", 0.7], ["/diagnosis", 0.8], ["/insight", 0.7], ["/contact", 0.8], ["/privacy", 0.2], ["/terms", 0.2]];
  const posts = await listPosts({ publishedOnly: true }).catch(() => []);
  return [
    ...statics.map(([p, priority]) => ({ url: absUrl(p), lastModified: now, priority })),
    // /services/ai-marketing 은 /ai-marketing 이 대표 URL 이므로 제외
    ...services.filter((s) => s.slug !== "ai-marketing").map((s) => ({ url: absUrl(`/services/${s.slug}`), lastModified: now, priority: 0.8 })),
    ...specialties.map((s) => ({ url: absUrl(`/specialty/${s.slug}`), lastModified: now, priority: 0.8 })),
    ...posts.map((p) => ({ url: absUrl(`/insight/${p.slug}`), lastModified: new Date(p.updated_at), priority: 0.6 })),
  ];
}
