import { siteConfig } from "@/site.config";
import { services, specialties } from "@/lib/content";
import { absUrl } from "@/lib/seo";

// 실험 기능: llms.txt 는 표준이 확정되지 않았으며 검색 노출을 보장하지 않습니다.
export const dynamic = "force-static";

export function GET() {
  if (!siteConfig.llmsTxt.enabled) return new Response("Not Found", { status: 404 });
  const lines = [
    `# ${siteConfig.brand.nameEn} (${siteConfig.brand.nameKo})`,
    "",
    `> ${siteConfig.brand.nameKo}(${siteConfig.brand.nameEn})는 ${siteConfig.company.legalName}(대표 ${siteConfig.company.ceo})가 운영하는 병·의원 전문 마케팅 및 브랜드 전략 컨설팅 서비스입니다. 의료기관이 아닙니다.`,
    "",
    "## 서비스",
    ...services.map((s) => `- [${s.title}](${absUrl(s.slug === "ai-marketing" ? "/ai-marketing" : `/services/${s.slug}`)}): ${s.lead}`),
    "",
    "## 진료과별 마케팅",
    ...specialties.map((s) => `- [${s.name} 마케팅](${absUrl(`/specialty/${s.slug}`)}): ${s.headline}`),
    "",
    "## 기타",
    `- [메디리셋 소개](${absUrl("/about")})`,
    `- [병원 마케팅 자가진단](${absUrl("/diagnosis")})`,
    `- [마케팅 인사이트](${absUrl("/insight")})`,
    `- [상담 문의](${absUrl("/contact")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
