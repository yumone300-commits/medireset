import { CtaBand, ProcessSection, ServiceSection } from "@/components/sections";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "병원 전문 마케팅 서비스 — 진단·브랜딩·네이버·구글·AI 검색",
  description: "병원 마케팅 정밀진단, 병원 브랜딩, 네이버·구글 마케팅, AI 검색 마케팅, 홈페이지, SNS·영상, 성과관리까지 병원 성장에 필요한 마케팅을 하나의 전략으로 연결합니다.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "서비스", path: "/services" }])} />
      <div className="pt-20 md:pt-24" />
      <ServiceSection headingLevel="h1" />
      <div className="border-t border-line"><ProcessSection /></div>
      <CtaBand />
    </>
  );
}
