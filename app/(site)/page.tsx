import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ArrowLink from "@/components/ArrowLink";
import { BudgetMixSection, CompareSection, HeroVisual, IconTile, KeywordMarquee, StatsBand, TrustBar, problemIcons } from "@/components/visuals";
import SelfCheck from "@/components/SelfCheck";
import ContactForm from "@/components/ContactForm";
import CeoSection from "@/components/CeoSection";
import InsightCard from "@/components/InsightCard";
import JsonLd from "@/components/JsonLd";
import { AiSection, DifferenceSection, FaqSection, PerformanceSection, ProcessSection, ServiceSection, SpecialtySection } from "@/components/sections";
import { faqs, problems } from "@/lib/content";
import { getSite } from "@/lib/site";
import { listPortfolio, listPosts } from "@/lib/store";
import { buildMetadata, faqLd } from "@/lib/seo";
import { insightTopics } from "@/lib/insights-seed";

export const metadata = buildMetadata({
  title: "메디리셋 MEDIRESET | 병원 마케팅 전문 회사 · 병원 AI 마케팅",
  description: "메디리셋(MEDIRESET)은 병·의원 전문 마케팅 회사입니다. 병원 마케팅 진단부터 브랜딩, 네이버·구글 검색, ChatGPT 등 AI 검색(AEO·GEO) 최적화까지 내원으로 이어지는 구조를 설계합니다.",
  path: "/",
  absoluteTitle: true,
});

export default async function Home() {
  const [site, posts, portfolio] = await Promise.all([getSite(), listPosts({ publishedOnly: true }), listPortfolio({ publishedOnly: true })]);

  return (
    <>
      <JsonLd data={faqLd(faqs)} />

      {/* 01 HERO */}
      <section className="relative overflow-hidden bg-paper pt-28 md:pt-36 lg:pt-40" aria-labelledby="hero-title">
        <div className="container-x grid items-center gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-4">
          <div className="relative z-10 pb-4 lg:pb-16">
            <p className="eyebrow text-mute fade-in" style={{ animationDelay: "0s" }}>MEDICAL MARKETING &amp; STRATEGY</p>
            <h1 id="hero-title" className="h-hero mt-6">
              <span className="rise block overflow-hidden pb-1"><span style={{ ["--d" as string]: "80ms" }}>병원 마케팅,</span></span>
              <span className="rise block overflow-hidden pb-1"><span style={{ ["--d" as string]: "220ms" }}>이제 <span className="font-en text-red">RESET.</span></span></span>
            </h1>
            <p className="mt-8 text-[20px] font-semibold leading-[1.6] text-charcoal md:text-[24px]">광고의 방식을 바꾸고,<br />병원의 성장 전략을 다시 설계합니다.</p>
            <p className="mt-5 text-[16px] leading-[1.8] text-mute md:text-[17px]">AI와 데이터, 브랜드 전략을 기반으로<br />환자에게 선택받는 병원을 설계합니다.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ArrowLink href="/contact" size="lg">우리 병원 마케팅 진단 신청</ArrowLink>
              <ArrowLink href="/about" variant="outline" size="lg">메디리셋 알아보기</ArrowLink>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[640px] lg:-mr-6">
            <HeroVisual />
          </div>
        </div>
        <div className="mt-10 border-t border-charcoal/15 bg-white lg:mt-4">
          <TrustBar />
        </div>
      </section>

      {/* 02 PROBLEM */}
      <section className="py-24 md:py-36" aria-labelledby="problem-title">
        <div className="container-x">
          <div className="reveal">
            <p className="eyebrow mb-5 text-red">WHAT IS YOUR PROBLEM?</p>
            <h2 id="problem-title" className="h-section">원장님,<br />어떤 고민이 있으신가요?</h2>
          </div>
          <ul className="mt-14 grid gap-px border border-line bg-line md:mt-20 md:grid-cols-2 lg:grid-cols-3">
            {problems.map((p, i) => (
              <li key={p.no} className="reveal bg-white" style={{ ["--d" as string]: `${(i % 3) * 70}ms` }}>
                <Link href={p.href} className="group flex h-full min-h-[170px] md:min-h-[220px] flex-col justify-between p-8 transition-colors duration-300 hover:bg-red md:p-10">
                  <div className="flex items-start justify-between">
                    <span className="flex items-center gap-4">
                      <IconTile icon={problemIcons[p.no]} tone="light" className="group-hover:bg-white group-hover:text-red" />
                      <span className="font-en text-[15px] font-bold tracking-[0.08em] text-mute transition-colors group-hover:text-white/70">{p.no}</span>
                    </span>
                    <ArrowUpRight className="size-6 text-charcoal transition-all group-hover:text-white" aria-hidden />
                  </div>
                  <div>
                    <p className="text-[20px] font-bold leading-[1.5] text-charcoal transition-colors group-hover:text-white md:text-[22px]">{p.text}</p>
                    <p className="mt-3 text-[14px] text-mute transition-colors group-hover:text-white/80">{p.label} 보기 →</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="reveal mt-16 text-center text-[clamp(24px,3vw,38px)] font-bold leading-[1.45] tracking-[-0.03em] text-charcoal md:mt-24">
            문제는 광고의 양이 아니라,<br /><span className="relative inline-block">마케팅의 방향<span className="absolute -bottom-1 left-0 h-[6px] w-full bg-red/80" aria-hidden /></span>일 수 있습니다.
          </p>
        </div>
      </section>

      {/* 03 DIFFERENCE */}
      <DifferenceSection />

      {/* 03-1 비교표 */}
      <CompareSection />

      {/* 04 SERVICE */}
      <ServiceSection />

      {/* 04-1 예산 구성 예시 */}
      <BudgetMixSection />
      <KeywordMarquee />

      {/* 05 SPECIALTY */}
      <SpecialtySection />

      {/* 06 AI MARKETING */}
      <AiSection />

      {/* 07 PROCESS */}
      <ProcessSection />

      {/* 07-1 숫자 지표 */}
      <StatsBand />

      {/* 08 PERFORMANCE */}
      <PerformanceSection />

      {/* 포트폴리오: 게재 동의된 실제 사례가 있을 때만 노출 */}
      {portfolio.length > 0 && (
        <section className="py-24 md:py-32" aria-labelledby="case-title">
          <div className="container-x">
            <div className="reveal"><p className="eyebrow mb-5 text-red">CASE</p><h2 id="case-title" className="h-section">메디리셋 프로젝트</h2></div>
            <ul className="mt-14 grid gap-8 md:grid-cols-3">
              {portfolio.slice(0, 3).map((c) => (
                <li key={c.id} className="reveal border-t-2 border-charcoal pt-6">
                  <p className="text-[13px] font-semibold text-red">{c.specialty}</p>
                  <h3 className="mt-3 text-[22px] font-bold">{c.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.75] text-mute">{c.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 09 CEO */}
      <CeoSection site={site} />

      {/* 10 SELF CHECK */}
      <section id="self-check" className="bg-paper py-24 md:py-36" aria-labelledby="check-title">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="reveal">
              <p className="eyebrow mb-5 text-red">SELF CHECK</p>
              <h2 id="check-title" className="h-section">우리 병원의 마케팅 경쟁력은<br />몇 점일까요?</h2>
            </div>
            <p className="reveal text-[16px] leading-[1.75] text-mute">10개 문항, 약 2분 · 개인정보 입력 없이<br />바로 결과를 확인할 수 있습니다.</p>
          </div>
          <div className="reveal mt-14"><SelfCheck /></div>
        </div>
      </section>

      {/* 11 INSIGHT */}
      <section className="py-24 md:py-36" aria-labelledby="insight-title">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="reveal">
              <p className="eyebrow mb-5 text-red">INSIGHT</p>
              <h2 id="insight-title" className="h-section">병원 마케팅의 변화,<br />메디리셋이 전합니다.</h2>
            </div>
            <div className="reveal flex gap-6">
              {posts.length > 0 && <Link href="/insight" className="arrow-move inline-flex items-center gap-2 text-[15px] font-semibold text-charcoal hover:text-red">전체 인사이트 <ArrowRight className="size-4" aria-hidden /></Link>}
              {site.social.blog && <a href={site.social.blog} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[15px] font-semibold text-charcoal hover:text-red">공식 블로그 <ArrowUpRight className="size-4" aria-hidden /></a>}
            </div>
          </div>
          {posts.length > 0 ? (
            <ul className="mt-14 grid gap-10 md:grid-cols-3">
              {posts.slice(0, 3).map((p) => <li key={p.slug} className="reveal"><InsightCard post={p} /></li>)}
            </ul>
          ) : (
            <div className="reveal mt-14 border-t-2 border-charcoal">
              <p className="py-5 text-[14px] font-semibold text-mute">발행 예정 콘텐츠</p>
              <ul className="grid md:grid-cols-2">
                {insightTopics.map((t, i) => (
                  <li key={t} className="flex gap-4 border-t border-line py-5 text-[17px] font-semibold text-charcoal md:odd:pr-8">
                    <span className="font-en text-[14px] text-red">{String(i + 1).padStart(2, "0")}</span>{t}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* 12 FAQ */}
      <div className="border-t border-line"><FaqSection /></div>

      {/* 13 CONTACT */}
      <section id="contact" className="bg-red py-24 text-white md:py-36" aria-labelledby="contact-title">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="reveal">
            <p className="eyebrow mb-5 text-white/70">CONTACT</p>
            <h2 id="contact-title" className="h-section text-white!">원장님,<br />이제 마케팅을<br />리셋하세요.</h2>
            <p className="mt-8 text-[18px] leading-[1.8] text-white/90">우리 병원에 필요한 마케팅이 무엇인지,<br />현재 상황부터 함께 진단하겠습니다.</p>
            <p className="mt-16 hidden font-en text-[120px] font-extrabold leading-none tracking-[-0.06em] text-white/15 lg:block" aria-hidden>RESET.</p>
          </div>
          <div className="reveal"><ContactForm invert /></div>
        </div>
      </section>
    </>
  );
}
