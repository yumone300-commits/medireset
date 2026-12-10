import JsonLd from "@/components/JsonLd";
import SelfCheck from "@/components/SelfCheck";
import { CtaBand, PageHero } from "@/components/sections";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "병원 마케팅 자가진단 — 우리 병원 마케팅 경쟁력 점수",
  description: "10개 문항으로 우리 병원의 마케팅 경쟁력을 확인해 보세요. 개인정보 입력 없이 바로 결과를 확인할 수 있는 병원 마케팅 자가진단 체크리스트입니다.",
  path: "/diagnosis",
});

export default function DiagnosisPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "병원 마케팅 자가진단", path: "/diagnosis" }])} />
      <PageHero eyebrow="SELF CHECK" title={<>우리 병원의 마케팅 경쟁력은<br />몇 점일까요?</>} desc="10개 문항에 0~10점으로 응답해 주세요. 개인정보 입력 없이 결과를 바로 확인할 수 있으며, 응답 내용은 저장되지 않습니다." crumbs={[{ name: "병원 마케팅 자가진단", href: "/diagnosis" }]} />
      <section className="py-16 md:py-24">
        <div className="container-x">
          <SelfCheck />
          <div className="mt-16 grid gap-px border border-line bg-line text-[15px] md:grid-cols-4">
            {[["0~39점", "마케팅 구조 재정비 필요"], ["40~69점", "마케팅 전략 개선 필요"], ["70~89점", "성장 전략 고도화 필요"], ["90~100점", "지속적인 최적화 필요"]].map(([a, b]) => (
              <div key={a} className="bg-white p-6"><p className="font-en text-[20px] font-bold">{a}</p><p className="mt-1 text-mute">{b}</p></div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="점수보다 중요한 것은 다음 행동입니다." desc="자가진단 결과를 바탕으로 우리 병원에 필요한 개선 방향을 함께 확인하세요." />
    </>
  );
}
