import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ArrowLink from "./ArrowLink";
import SectionHead from "./SectionHead";
import { differences, faqs, performanceItems, processSteps, services, specialties } from "@/lib/content";

/* ---------------- DIFFERENCE ---------------- */
export function DifferenceSection() {
  return (
    <section className="bg-charcoal py-24 md:py-36 text-white" aria-labelledby="why-title">
      <div className="container-x">
        <div className="reveal">
          <p className="eyebrow mb-5 text-red">WHY MEDIRESET?</p>
          <h2 id="why-title" className="h-section text-white!">광고 대행을 넘어,<br />병원의 성장 파트너로.</h2>
        </div>
        <ol className="mt-16 md:mt-24 border-t border-white/15">
          {differences.map((d, i) => (
            <li key={d.no} className="reveal group grid gap-4 border-b border-white/15 py-10 md:grid-cols-[120px_1fr_1.1fr] md:items-baseline md:gap-10 md:py-14" style={{ ["--d" as string]: `${i * 80}ms` }}>
              <span className="font-en text-[15px] font-semibold text-white/40">{d.no}</span>
              <h3 className="font-en text-[44px] font-extrabold leading-none tracking-[-0.04em] text-white! transition-colors group-hover:text-red! md:text-[72px]">{d.en}</h3>
              <div>
                <p className="text-[20px] font-bold text-white md:text-[24px]">{d.title}</p>
                <p className="mt-3 text-[16px] leading-[1.8] text-white/65 md:text-[17px]">{d.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="reveal mt-16 text-right font-en text-[clamp(36px,7vw,104px)] font-extrabold leading-none tracking-[-0.05em] text-white">
          RESET THE STANDARD<span className="text-red">.</span>
        </p>
      </div>
    </section>
  );
}

/* ---------------- SERVICE ---------------- */
export function ServiceSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return (
    <section className="py-24 md:py-36" aria-labelledby="service-title">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="reveal max-w-[880px]">
            <p className="eyebrow mb-5 text-red">SERVICE</p>
            {headingLevel === "h1" ? (
              <h1 id="service-title" className="h-section">병원 성장에 필요한 마케팅,<br />하나의 전략으로 연결합니다.</h1>
            ) : (
              <h2 id="service-title" className="h-section">병원 성장에 필요한 마케팅,<br />하나의 전략으로 연결합니다.</h2>
            )}
          </div>
          <p className="reveal max-w-[380px] text-[16px] leading-[1.8] text-mute">진단에서 브랜딩, 검색, 콘텐츠, 성과관리까지. 각각의 서비스는 하나의 병원 전략 안에서 서로 연결되어 운영됩니다.</p>
        </div>

        {/* 대표 서비스 2개: 에디토리얼 대형 블록 */}
        <div className="mt-16 grid gap-px bg-line md:grid-cols-2 border border-line">
          {[services[0], services[4]].map((s) => (
            <Link key={s.slug} href={s.slug === "ai-marketing" ? "/ai-marketing" : `/services/${s.slug}`} className={`reveal group relative flex min-h-[420px] flex-col justify-between overflow-hidden p-8 md:p-12 transition-colors ${s.slug === "ai-marketing" ? "bg-charcoal text-white" : "bg-paper"}`}>
              <div className="flex items-start justify-between">
                <span className={`font-en text-[15px] font-semibold ${s.slug === "ai-marketing" ? "text-white/50" : "text-mute"}`}>{s.no} — {s.en}</span>
                <ArrowUpRight className="size-8 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red" aria-hidden />
              </div>
              <span aria-hidden className={`pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 font-en text-[180px] font-extrabold leading-none tracking-[-0.06em] ${s.slug === "ai-marketing" ? "text-white/[0.05]" : "text-charcoal/[0.05]"}`}>{s.no}</span>
              <div className="relative">
                <h3 className={`text-[30px] font-bold md:text-[40px] ${s.slug === "ai-marketing" ? "text-white!" : ""}`}>{s.title}</h3>
                <p className={`mt-4 max-w-[460px] text-[16px] leading-[1.75] ${s.slug === "ai-marketing" ? "text-white/70" : "text-mute"}`}>{s.lead}</p>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <li key={it} className={`border px-3 py-1.5 text-[13px] ${s.slug === "ai-marketing" ? "border-white/25 text-white/80" : "border-charcoal/15 text-ink"}`}>{it}</li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </div>

        {/* 나머지 서비스: 인덱스 리스트 */}
        <ul className="border-b border-line">
          {services.filter((s) => !["diagnosis", "ai-marketing"].includes(s.slug)).map((s, i) => (
            <li key={s.slug} className="reveal border-t border-line first:border-t-0" style={{ ["--d" as string]: `${i * 60}ms` }}>
              <Link href={`/services/${s.slug}`} className="group grid items-center gap-3 py-8 md:grid-cols-[100px_1.1fr_1.4fr_48px] md:gap-8 md:py-10">
                <span className="font-en text-[15px] font-semibold text-mute">{s.no}</span>
                <h3 className="text-[24px] font-bold transition-colors group-hover:text-red md:text-[30px]">{s.title}</h3>
                <p className="text-[15px] leading-[1.7] text-mute">{s.items.join(" · ")}</p>
                <span className="hidden size-12 items-center justify-center border border-line transition-colors group-hover:border-red group-hover:bg-red group-hover:text-white md:flex"><ArrowRight className="size-5" aria-hidden /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- SPECIALTY ---------------- */
export function SpecialtySection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const H = headingLevel;
  return (
    <section className="bg-paper py-24 md:py-36" aria-labelledby="specialty-title">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div className="reveal">
            <p className="eyebrow mb-5 text-red">SPECIALTY</p>
            <H id="specialty-title" className="h-section">모든 병원의 마케팅이<br />같을 수는 없습니다.</H>
          </div>
          <p className="reveal text-[17px] leading-[1.8] text-mute lg:pb-2">진료과목에 따라 환자의 검색 의도와 선택 기준이 다릅니다.<br className="hidden md:block" /> 메디리셋은 진료과목별 특성을 고려한 맞춤형 전략을 설계합니다.</p>
        </div>
        <ul className="mt-16 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {specialties.map((s, i) => (
            <li key={s.slug} className="reveal bg-white" style={{ ["--d" as string]: `${(i % 3) * 70}ms` }}>
              <Link href={`/specialty/${s.slug}`} className="group relative flex h-full min-h-[180px] md:min-h-[260px] flex-col justify-between overflow-hidden p-8 transition-colors duration-300 hover:bg-charcoal">
                <span className="font-en text-[13px] font-semibold tracking-[0.12em] text-mute group-hover:text-white/50">{String(i + 1).padStart(2, "0")} / {s.en}</span>
                <div>
                  <h3 className="text-[30px] font-bold transition-colors group-hover:text-white!">{s.name} 마케팅</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-mute group-hover:text-white/70">{s.headline}</p>
                </div>
                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-red transition-all duration-500 group-hover:w-full" aria-hidden />
              </Link>
            </li>
          ))}
          <li className="reveal bg-red">
            <Link href="/contact?topic=other-specialty" className="group flex h-full min-h-[180px] md:min-h-[260px] flex-col justify-between p-8 text-white">
              <span className="font-en text-[13px] font-semibold tracking-[0.12em] text-white/70">09 / OTHERS</span>
              <div>
                <h3 className="text-[30px] font-bold text-white!">기타 병·의원</h3>
                <p className="mt-3 flex items-center gap-2 text-[15px] text-white/85">진료과목에 맞는 전략을 상담해 드립니다 <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></p>
              </div>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ---------------- AI MARKETING ---------------- */
export const aiPillars = [
  { en: "SEO", title: "검색엔진에서 발견되기 위한 최적화", body: "색인, 메타데이터, 페이지 구조, 속도 등 검색엔진이 병원 정보를 정확히 읽을 수 있는 기반을 만듭니다." },
  { en: "GEO", title: "생성형 AI 답변 환경에 대응하는 콘텐츠 최적화", body: "AI가 참고하기 쉬운 명확한 문장, 출처가 분명한 정보, 일관된 표현으로 콘텐츠를 설계합니다." },
  { en: "AEO", title: "환자의 질문에 명확하게 답하는 콘텐츠 전략", body: "환자가 실제로 묻는 질문을 수집하고, 질문-답변 구조의 콘텐츠와 FAQ로 정리합니다." },
  { en: "ENTITY", title: "병원 고유 정보의 일관성 관리", body: "병원명, 위치, 진료과목, 의료진 정보가 홈페이지·플레이스·지도·SNS에서 동일하게 관리되도록 정비합니다." },
];

export function AiSection({ headingLevel = "h2", showCta = true }: { headingLevel?: "h1" | "h2"; showCta?: boolean }) {
  const H = headingLevel;
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-white md:py-36" aria-labelledby="ai-title">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal">
            <p className="eyebrow mb-5 text-red">THE NEXT SEARCH ERA</p>
            <H id="ai-title" className="h-section text-white!">환자의 검색 방식이<br />달라지고 있습니다.</H>
            <p className="mt-8 text-[18px] leading-[1.85] text-white/70 md:text-[20px]">네이버에서 검색하고,<br />구글에서 비교하고,<br />AI에게 질문하는 시대.<br /><strong className="text-white">이제 병원 마케팅도 달라져야 합니다.</strong></p>
          </div>
          {/* 검색 환경 변화 다이어그램 */}
          <div className="reveal space-y-4 self-end" style={{ ["--d" as string]: "120ms" }}>
            <FlowRow label="기존 검색 환경" steps={["키워드 검색", "정보 탐색", "병원 비교"]} dim />
            <FlowRow label="새로운 검색 환경" steps={["자연어 질문", "AI 답변·정보 탐색", "병원 비교·선택"]} />
          </div>
        </div>

        {/* 개념 예시 화면 */}
        <figure className="reveal mt-16 border border-white/15 bg-white/[0.03] p-6 md:p-10">
          <figcaption className="mb-6 flex flex-wrap items-center justify-between gap-2 text-[13px] text-white/50">
            <span className="eyebrow text-white/60">CONCEPT EXAMPLE</span>
            <span>※ 실제 AI 서비스의 답변 화면이 아닌, 검색 환경 변화를 설명하기 위한 개념 예시입니다.</span>
          </figcaption>
          <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
            <div className="border border-white/15 p-5">
              <p className="text-[12px] font-semibold tracking-wide text-white/40">환자의 질문</p>
              <p className="mt-2 text-[17px] leading-[1.6] text-white">"무릎이 계단 내려갈 때만 아픈데, 우리 동네에서 어떤 병원에 가 보면 좋을까?"</p>
            </div>
            <div className="border border-white/15 p-5">
              <p className="text-[12px] font-semibold tracking-wide text-white/40">AI가 답변을 만들 때 참고하는 정보 (예시)</p>
              <ul className="mt-3 grid gap-2 text-[15px] text-white/80 sm:grid-cols-2">
                {["병원 홈페이지의 진료 정보", "지도·플레이스의 위치·진료시간", "질문에 답하는 정보성 콘텐츠", "일관된 병원명·진료과목 정보"].map((t) => (
                  <li key={t} className="flex items-start gap-2"><span className="mt-2 size-1.5 shrink-0 bg-red" aria-hidden />{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </figure>

        <ul className="mt-16 grid gap-px border border-white/15 bg-white/15 md:grid-cols-2 lg:grid-cols-4">
          {aiPillars.map((p, i) => (
            <li key={p.en} className="reveal bg-charcoal p-8" style={{ ["--d" as string]: `${i * 70}ms` }}>
              <p className="font-en text-[44px] font-extrabold leading-none tracking-[-0.04em] text-red">{p.en}</p>
              <h3 className="mt-6 text-[18px] font-bold leading-[1.45] text-white!">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.75] text-white/60">{p.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13px] text-white/45">메디리셋은 특정 AI 서비스에서의 추천, 검색 상위 노출, 환자 유입을 보장하지 않습니다. 검색 환경에 맞는 정보 구조와 콘텐츠를 준비하는 것을 목표로 합니다.</p>
        {showCta && (
          <div className="reveal mt-12">
            <ArrowLink href="/contact?topic=ai-search" size="lg">우리 병원의 AI 검색 경쟁력 진단하기</ArrowLink>
          </div>
        )}
      </div>
    </section>
  );
}

function FlowRow({ label, steps, dim }: { label: string; steps: string[]; dim?: boolean }) {
  return (
    <div className={`border p-5 md:p-6 ${dim ? "border-white/10" : "border-red/70 bg-red/[0.07]"}`}>
      <p className={`text-[13px] font-semibold ${dim ? "text-white/40" : "text-red"}`}>{label}</p>
      <ol className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-3">
            <span className={`text-[16px] font-semibold md:text-[18px] ${dim ? "text-white/45" : "text-white"}`}>{s}</span>
            {i < steps.length - 1 && <ArrowRight className={`size-4 ${dim ? "text-white/30" : "text-red"}`} aria-hidden />}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------- PROCESS ---------------- */
export function ProcessSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const H = headingLevel;
  return (
    <section className="py-24 md:py-36" aria-labelledby="process-title">
      <div className="container-x">
        <div className="reveal max-w-[880px]">
          <p className="eyebrow mb-5 text-red">PROCESS</p>
          <H id="process-title" className="h-section">마케팅에도<br />체계적인 프로세스가 필요합니다.</H>
        </div>
        <ol className="relative mt-16 grid gap-0 lg:mt-24 lg:grid-cols-6">
          <span aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-line lg:left-0 lg:right-0 lg:top-[7px] lg:bottom-auto lg:h-px lg:w-auto" />
          {processSteps.map((s, i) => (
            <li key={s.no} className="reveal relative pb-10 pl-10 lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-12" style={{ ["--d" as string]: `${i * 90}ms` }}>
              <span aria-hidden className={`absolute left-0 top-1 size-[15px] border-2 lg:top-0 ${i === 0 ? "border-red bg-red" : "border-charcoal bg-white"}`} />
              <p className="font-en text-[13px] font-semibold tracking-[0.12em] text-mute">STEP {s.no}</p>
              <p className="mt-2 font-en text-[22px] font-extrabold tracking-[-0.02em] text-charcoal">{s.en}</p>
              <h3 className="mt-3 text-[17px] font-bold leading-[1.45]">{s.title}</h3>
              <p className="mt-3 inline-block bg-paper px-2.5 py-1 text-[13px] text-ink">결과물 · {s.output}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- PERFORMANCE ---------------- */
export function PerformanceSection() {
  return (
    <section className="bg-paper py-24 md:py-36" aria-labelledby="perf-title">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="reveal">
          <p className="eyebrow mb-5 text-red">PERFORMANCE</p>
          <h2 id="perf-title" className="h-section text-[clamp(30px,3.6vw,48px)]!">광고를 했다는 보고서가 아니라,<br /><span className="text-red">성과를 설명하는</span> 보고서.</h2>
          <p className="mt-8 max-w-[460px] text-[17px] leading-[1.8] text-mute">노출과 클릭만 나열하지 않습니다. 비용, 유입, 상담 전환을 함께 보고 다음 달의 의사결정에 필요한 근거를 정리합니다.</p>
          <div className="mt-10"><ArrowLink href="/services/performance" variant="outline">성과관리 서비스 보기</ArrowLink></div>
        </div>
        <div className="reveal">
          {/* 샘플 보고서 구조 (수치 없음) */}
          <div className="border border-line bg-white">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <p className="font-en text-[13px] font-bold tracking-[0.12em] text-charcoal">MONTHLY REPORT</p>
              <span className="bg-paper px-2 py-1 text-[12px] font-semibold text-mute">샘플 보고서 구성 · 수치 미포함</span>
            </div>
            <ul className="grid sm:grid-cols-2">
              {performanceItems.map((p, i) => (
                <li key={p.en} className={`border-line p-6 ${i % 2 === 0 ? "sm:border-r" : ""} ${i < 4 ? "border-b" : i === 4 ? "border-b sm:border-b-0" : ""}`}>
                  <p className="font-en text-[12px] font-bold tracking-[0.12em] text-red">{String(i + 1).padStart(2, "0")} {p.en}</p>
                  <h3 className="mt-2 text-[18px] font-bold">{p.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-mute">{p.body}</p>
                  <div aria-hidden className="mt-4 flex h-8 items-end gap-1">
                    {[3, 5, 4, 6, 5, 7].map((h, k) => <span key={k} className="w-full bg-line" style={{ height: `${h * 12}%` }} />)}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-3 text-[13px] text-mute">※ 위 그래프는 보고서 구성을 설명하기 위한 형태 예시이며 실제 성과 데이터가 아닙니다.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function FaqSection({ items = faqs, title = "자주 묻는 질문" }: { items?: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="py-24 md:py-36" aria-labelledby="faq-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="reveal">
          <p className="eyebrow mb-5 text-red">FAQ</p>
          <h2 id="faq-title" className="h-section">{title}</h2>
        </div>
        <div className="reveal border-t border-charcoal">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 text-[18px] font-bold text-charcoal md:text-[20px] [&::-webkit-details-marker]:hidden">
                <span><span className="mr-3 font-en text-red">Q.</span>{f.q}</span>
                <span aria-hidden className="relative size-5 shrink-0">
                  <span className="absolute left-0 top-1/2 h-[2px] w-5 -translate-y-1/2 bg-charcoal" />
                  <span className="absolute left-1/2 top-0 h-5 w-[2px] -translate-x-1/2 bg-charcoal transition-transform group-open:scale-y-0" />
                </span>
              </summary>
              <p className="pb-8 pr-10 text-[16px] leading-[1.85] text-ink">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA BAND (subpages) ---------------- */
export function CtaBand({ title = "원장님, 이제 마케팅을 리셋하세요.", desc = "우리 병원에 필요한 마케팅이 무엇인지, 현재 상황부터 함께 진단하겠습니다.", href = "/contact", label = "병원 마케팅 진단 신청" }: { title?: string; desc?: string; href?: string; label?: string }) {
  return (
    <section className="bg-red py-20 text-white md:py-28">
      <div className="container-x flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="reveal">
          <p className="eyebrow mb-4 text-white/70">CONTACT</p>
          <h2 className="h-section text-white!">{title}</h2>
          <p className="mt-5 text-[17px] text-white/85">{desc}</p>
        </div>
        <div className="reveal flex flex-wrap gap-3">
          <ArrowLink href={href} variant="white" size="lg">{label}</ArrowLink>
          <ArrowLink href="/diagnosis" variant="ghost-white" size="lg">자가진단 해보기</ArrowLink>
        </div>
      </div>
    </section>
  );
}

/* ---------------- SUBPAGE HERO ---------------- */
export function PageHero({ eyebrow, title, desc, crumbs }: { eyebrow: string; title: React.ReactNode; desc?: React.ReactNode; crumbs?: { name: string; href: string }[] }) {
  return (
    <section className="border-b border-line bg-paper pb-16 pt-36 md:pb-24 md:pt-48">
      <div className="container-x">
        {crumbs && (
          <nav aria-label="현재 위치" className="mb-10 text-[13px] text-mute">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-red">홈</Link></li>
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-2">
                  <span aria-hidden>/</span>
                  {i === crumbs.length - 1 ? <span aria-current="page" className="text-charcoal">{c.name}</span> : <Link href={c.href} className="hover:text-red">{c.name}</Link>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <SectionHead as="h1" eyebrow={eyebrow} title={title} desc={desc} />
      </div>
    </section>
  );
}
