import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";
import { absUrl } from "@/lib/seo";

/** AI 크롤러 정책은 site.config.ts 의 crawlers.allowAIBots 로 변경합니다. */
export default function robots(): MetadataRoute.Robots {
  const disallow = ["/admin", "/api/"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      ...siteConfig.crawlers.aiBots.map((ua) => (siteConfig.crawlers.allowAIBots ? { userAgent: ua, allow: "/", disallow } : { userAgent: ua, disallow: "/" })),
    ],
    sitemap: absUrl("/sitemap.xml"),
    host: siteConfig.url,
  };
}
