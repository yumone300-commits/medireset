import CeoSection from "@/components/CeoSection";
import JsonLd from "@/components/JsonLd";
import { CtaBand, DifferenceSection, PageHero } from "@/components/sections";
import { getSite } from "@/lib/site";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "메디리셋 소개 — 병원 마케팅의 기준을 리셋하다",
  description: "메디리셋(MEDIRESET)은 (주)염원컴퍼니가 운영하는 병·의원 전문 마케팅 및 브랜드 전략 컨설팅 서비스입니다. 브랜드 철학, 핵심 가치, 대표 소개를 확인하세요.",
  path: "/about",
});

const values = [
  ["STRATEGY", "전략", "병원의 상황에서 출발하는 맞춤형 전략"],
  ["DATA", "데이터", "감이 아닌 측정 가능한 근거"],
  ["AI", "기술과 혁신", "변화하는 검색 환경에 대한 대응"],
  ["BRAND", "브랜드 경쟁력", "환자가 선택하는 이유"],
  ["PERFORMANCE", "성과관리", "설명할 수 있는 결과"],
  ["TRUST", "신뢰", "과장 없는 정직한 커뮤니케이션"],
];

export default async function AboutPage() {
  const site = await getSite();
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "메디리셋 소개", path: "/about" }])} />
      <PageHero eyebrow="ABOUT MEDIRESET" title={<>병원 마케팅의 기준을<br /><span className="text-red">리셋</span>하다.</>} desc={<>노출을 넘어 선택으로. 클릭을 넘어 내원으로.<br />메디리셋은 기존의 획일적인 광고 방식에서 벗어나 AI, 데이터, 브랜드 전략을 기반으로 병원의 마케팅 구조를 다시 설계합니다.</>} crumbs={[{ name: "메디리셋 소개", href: "/about" }]} />
      <section className="py-20 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="reveal">
            <p className="eyebrow mb-4 text-red">PHILOSOPHY</p>
            <p className="font-en text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.95] tracking-[-0.05em] text-charcoal">RESET<br />THE<br />STANDARD<span className="text-red">.</span></p>
          </div>
          <div className="reveal self-end text-[17px] leading-[1.95] text-ink">
            <p>병원 마케팅은 오랫동안 "얼마나 많이 노출되는가"를 기준으로 평가되어 왔습니다. 하지만 환자는 노출만으로 병원을 선택하지 않습니다.</p>
            <p className="mt-5">메디리셋은 병원의 진료 철학과 전문성, 지역과 경쟁 환경, 환자의 검색 방식을 먼저 이해한 뒤 마케팅을 설계합니다. 광고는 그 전략을 실행하는 수단 중 하나일 뿐입니다.</p>
            <p className="mt-5 font-semibold text-charcoal">단순 광고 대행이 아닌, 병원의 지속적인 성장을 함께 고민하는 마케팅 전략 파트너. 그것이 메디리셋이 정의하는 새로운 기준입니다.</p>
          </div>
        </div>
        <ul className="container-x mt-20 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {values.map(([en, ko, d], i) => (
            <li key={en} className="reveal bg-white p-8" style={{ ["--d" as string]: `${(i % 3) * 60}ms` }}>
              <p className="font-en text-[28px] font-extrabold tracking-[-0.03em] text-charcoal">{en}</p>
              <p className="mt-1 text-[14px] font-semibold text-red">{ko}</p>
              <p className="mt-4 text-[15px] text-mute">{d}</p>
            </li>
          ))}
        </ul>
      </section>
      <DifferenceSection />
      <CeoSection site={site} />
      <section className="border-t border-line bg-paper py-16">
        <div className="container-x text-[15px] leading-[1.9] text-ink">
          <p><strong>운영사</strong> {site.company.legalName} · <strong>대표</strong> {site.company.ceo}</p>
          <p className="mt-1 text-mute">메디리셋은 의료기관이 아닌 병·의원 대상 마케팅 및 브랜드 전략 컨설팅 서비스입니다.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
