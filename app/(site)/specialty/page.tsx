import { CtaBand, SpecialtySection } from "@/components/sections";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "진료과별 병원 마케팅 — 피부과·성형외과·치과·정형외과·안과·내과·한의원",
  description: "진료과목에 따라 환자의 검색 의도와 선택 기준이 다릅니다. 피부과, 성형외과, 치과, 정형외과, 안과, 내과, 한의원, 검진센터별 맞춤 마케팅 전략을 소개합니다.",
  path: "/specialty",
});

export default function SpecialtyPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "진료과별 마케팅", path: "/specialty" }])} />
      <div className="bg-paper pt-20 md:pt-24" />
      <SpecialtySection headingLevel="h1" />
      <CtaBand title="우리 병원 진료과목에 맞는 전략이 필요하신가요?" />
    </>
  );
}
