import { siteConfig } from "@/site.config";
import { services, specialties } from "@/lib/content";
import { listPosts } from "@/lib/store";
import { absUrl } from "@/lib/seo";

/** 네이버 서치어드바이저 RSS 제출용 피드. 인사이트 글 + 핵심 서비스·진료과 페이지를 담습니다. */
export const revalidate = 3600;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const posts = await listPosts({ publishedOnly: true }).catch(() => []);
  const build = new Date();
  const items = [
    ...posts.map((p) => ({ title: p.title, link: absUrl(`/insight/${p.slug}`), desc: p.description, date: new Date(p.published_at || p.updated_at) })),
    ...services.map((s) => ({ title: `${s.title} | 메디리셋`, link: absUrl(s.slug === "ai-marketing" ? "/ai-marketing" : `/services/${s.slug}`), desc: s.lead, date: build })),
    ...specialties.map((s) => ({ title: `${s.name} 마케팅 | 메디리셋`, link: absUrl(`/specialty/${s.slug}`), desc: s.headline, date: build })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(`${siteConfig.brand.nameKo} ${siteConfig.brand.nameEn} | 병원 마케팅 인사이트`)}</title>
<link>${absUrl("/")}</link>
<description>${esc("메디리셋(MEDIRESET)은 (주)염원컴퍼니가 운영하는 병·의원 전문 마케팅 회사입니다. 병원 마케팅, 네이버·구글 검색, AI 검색(AEO·GEO) 인사이트를 전합니다.")}</description>
<language>ko-KR</language>
<lastBuildDate>${build.toUTCString()}</lastBuildDate>
<atom:link href="${absUrl("/rss.xml")}" rel="self" type="application/rss+xml"/>
${items.map((it) => `<item><title>${esc(it.title)}</title><link>${it.link}</link><guid isPermaLink="true">${it.link}</guid><description>${esc(it.desc || "")}</description><pubDate>${it.date.toUTCString()}</pubDate></item>`).join("\n")}
</channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
