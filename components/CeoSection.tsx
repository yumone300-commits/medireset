/* eslint-disable @next/next/no-img-element */
import { ceoCareer } from "@/lib/content";
import type { Site } from "@/lib/site";

export default function CeoSection({ site, headingLevel = "h2" }: { site: Site; headingLevel?: "h1" | "h2" }) {
  const H = headingLevel;
  return (
    <section className="py-24 md:py-36" aria-labelledby="ceo-title">
      <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="mask relative aspect-[4/5] w-full overflow-hidden">
          <div className="mask-inner absolute inset-0 overflow-hidden bg-charcoal">
          {site.ceo.photoUrl ? (
            <img src={site.ceo.photoUrl} alt={`${site.ceo.name} 메디리셋 대표`} className="h-full w-full object-cover" loading="lazy" />
          ) : (
            <div className="flex h-full flex-col justify-between p-8 text-white md:p-10">
              <p className="eyebrow text-white/50">CEO & MARKETING STRATEGIST</p>
              <div>
                <p className="font-en text-[64px] font-extrabold leading-[0.95] tracking-[-0.05em] md:text-[84px]">YEOM<br />HYE<br />DAN<span className="text-red">.</span></p>
                <p className="mt-6 text-[15px] text-white/60">염혜단 · (주)염원컴퍼니 대표</p>
              </div>
            </div>
          )}
          <span aria-hidden className="absolute bottom-0 left-0 h-2 w-1/3 bg-red" />
          </div>
        </div>
        <div className="self-center">
          <div className="reveal">
            <p className="eyebrow mb-5 text-red">CEO</p>
            <H id="ceo-title" className="h-section">마케팅 경력 20년,<br />전략의 깊이가 다릅니다.</H>
            <p className="mt-10 text-[28px] font-bold text-charcoal">{site.ceo.name} <span className="ml-2 font-en text-[15px] font-semibold tracking-wide text-mute">{site.ceo.title}</span></p>
          </div>
          <ul className="reveal mt-8 border-t border-line">
            {ceoCareer.map((c) => (
              <li key={c} className="flex gap-4 border-b border-line py-3.5 text-[16px] text-ink"><span className="mt-[11px] h-px w-4 shrink-0 bg-red" aria-hidden />{c}</li>
            ))}
          </ul>
          <blockquote className="reveal mt-10 border-l-[3px] border-red pl-6 text-[16px] leading-[1.9] text-ink md:text-[17px]">
            <p>마케팅 경력 20년, 마케팅 전문 대행사를 운영하며 브랜드 전략과 AEO·GEO 컨설팅을 중심으로 기업의 성장 구조를 설계해 왔습니다.</p>
            <p className="mt-3">메디리셋은 이러한 경험을 기반으로 병·의원의 특성과 의료광고 환경에 맞는 마케팅 전략을 설계합니다.</p>
            <p className="mt-3 font-semibold text-charcoal">단순한 광고 대행이 아닌 병원의 성장 방향을 함께 고민하는 파트너가 되겠습니다.</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
