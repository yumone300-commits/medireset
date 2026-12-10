import JsonLd from "@/components/JsonLd";
import { CtaBand, PageHero, PerformanceSection, ProcessSection } from "@/components/sections";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "운영 프로세스 및 성과관리 — 진단부터 최적화까지",
  description: "진단, 분석, 전략, 실행, 측정, 최적화의 6단계 병원 마케팅 운영 시스템과 성과를 설명하는 월간 보고 체계를 소개합니다.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "운영 및 성과관리", path: "/process" }])} />
      <PageHero eyebrow="PROCESS & PERFORMANCE" title={<>체계가 있는 마케팅은<br />설명할 수 있습니다.</>} desc="메디리셋은 모든 병원 프로젝트를 같은 운영 체계 안에서 진행하고, 매월 성과와 개선 계획을 공유합니다." crumbs={[{ name: "운영 및 성과관리", href: "/process" }]} />
      <ProcessSection />
      <PerformanceSection />
      <CtaBand />
    </>
  );
}
