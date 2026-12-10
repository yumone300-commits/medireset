import { AiSection, CtaBand, FaqSection, PageHero } from "@/components/sections";
import JsonLd from "@/components/JsonLd";
import { services } from "@/lib/content";
import { breadcrumbLd, buildMetadata, faqLd, serviceLd } from "@/lib/seo";

const s = services.find((x) => x.slug === "ai-marketing")!;
const aiFaqs = [
  { q: "AI 검색 마케팅을 하면 ChatGPT에서 우리 병원이 추천되나요?", a: "특정 AI 서비스의 답변이나 추천은 해당 서비스의 알고리즘에 따라 결정되므로 보장할 수 없습니다. AI 검색 마케팅은 AI가 참고하는 웹 정보 속에서 병원 정보가 정확하고 일관되게 전달되도록 기반을 정비하는 작업입니다." },
  { q: "GEO와 SEO는 무엇이 다른가요?", a: "SEO는 검색엔진 결과에서 페이지가 발견되도록 최적화하는 것이고, GEO는 생성형 AI가 답변을 만들 때 참고하기 쉬운 형태로 콘텐츠와 정보 구조를 정비하는 것입니다. 두 가지는 대체 관계가 아니라 함께 필요한 기반입니다." },
  { q: "엔티티 정보 정비란 무엇인가요?", a: "병원명, 주소, 진료과목, 진료시간, 의료진 정보처럼 병원을 식별하는 고유 정보를 홈페이지, 지도, 플레이스, SNS 등 모든 채널에서 동일하게 관리하는 작업입니다." },
  { q: "기존 네이버 마케팅과 함께 진행해야 하나요?", a: "네. 국내 환자의 탐색은 여전히 네이버에서 많이 시작되므로, AI 검색 대응은 네이버·구글 마케팅과 함께 설계할 때 효과적입니다." },
];

export const metadata = buildMetadata({
  title: "병원 AI 검색 마케팅 — GEO·AEO·SEO·엔티티 최적화",
  description: "네이버에서 검색하고, 구글에서 비교하고, AI에게 질문하는 시대. 병원 엔티티 정보 정비, 질문형 콘텐츠, 구조화 데이터로 AI 검색 환경에 대응하는 메디리셋의 병원 GEO 마케팅.",
  path: "/ai-marketing",
});

export default function AiMarketingPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "AI 검색 마케팅", path: "/ai-marketing" }]), serviceLd({ name: "병원 AI 검색 마케팅", description: s.why, path: "/ai-marketing", serviceType: "병원 GEO·AEO·SEO 마케팅" }), faqLd(aiFaqs)]} />
      <PageHero eyebrow="AI MARKETING" title={<>AI에게 질문하는 환자에게도,<br />병원 정보가 정확하게.</>} desc="메디리셋의 대표 서비스. 검색엔진과 생성형 AI가 병원 정보를 정확하게 이해할 수 있도록 정보 구조와 콘텐츠를 설계합니다." crumbs={[{ name: "AI 검색 마케팅", href: "/ai-marketing" }]} />
      <AiSection />
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal">
            <p className="eyebrow mb-4 text-red">DELIVERABLES</p>
            <h2 className="h-sub">AI 검색 마케팅 진행 내용</h2>
          </div>
          <ol className="reveal border-t border-charcoal">
            {s.approach.map((a, i) => (
              <li key={a.title} className="grid grid-cols-[48px_1fr] gap-4 border-b border-line py-6">
                <span className="font-en text-[15px] font-bold text-red">{String(i + 1).padStart(2, "0")}</span>
                <div><h3 className="text-[19px] font-bold">{a.title}</h3><p className="mt-2 text-[15px] leading-[1.8] text-mute">{a.body}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <div className="border-t border-line"><FaqSection items={aiFaqs} title="AI 검색 마케팅 FAQ" /></div>
      <CtaBand href="/contact?topic=ai-search" label="AI 검색 경쟁력 진단 신청" title="우리 병원은 AI 검색에 준비되어 있을까요?" />
    </>
  );
}
