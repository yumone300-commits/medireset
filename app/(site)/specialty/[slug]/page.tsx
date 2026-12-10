import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CtaBand, PageHero } from "@/components/sections";
import ArrowLink from "@/components/ArrowLink";
import JsonLd from "@/components/JsonLd";
import { services, specialties } from "@/lib/content";
import { breadcrumbLd, buildMetadata, serviceLd } from "@/lib/seo";

export function generateStaticParams() {
  return specialties.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = specialties.find((x) => x.slug === slug);
  if (!s) return {};
  return buildMetadata({
    title: `${s.name} 마케팅 — ${s.name} 맞춤 병원 마케팅 전략`,
    description: `${s.intent} 메디리셋의 ${s.name} 마케팅 전략과 의료광고 점검 포인트를 소개합니다.`,
    path: `/specialty/${s.slug}`,
  });
}

export default async function SpecialtyDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = specialties.find((x) => x.slug === slug);
  if (!s) notFound();
  const idx = specialties.indexOf(s);
  const others = specialties.filter((x) => x.slug !== s.slug);

  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "진료과별 마케팅", path: "/specialty" }, { name: `${s.name} 마케팅`, path: `/specialty/${s.slug}` }]), serviceLd({ name: `${s.name} 마케팅`, description: s.intent, path: `/specialty/${s.slug}`, serviceType: `${s.name} 마케팅` })]} />
      <PageHero eyebrow={`SPECIALTY ${String(idx + 1).padStart(2, "0")} — ${s.en}`} title={<>{s.name} 마케팅</>} desc={s.headline} crumbs={[{ name: "진료과별 마케팅", href: "/specialty" }, { name: `${s.name} 마케팅`, href: `/specialty/${s.slug}` }]} />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal">
            <p className="eyebrow mb-4 text-red">PATIENT INTENT</p>
            <h2 className="h-sub">{s.name} 환자는 이렇게 찾습니다.</h2>
            <p className="mt-6 text-[17px] leading-[1.9] text-ink">{s.intent}</p>
          </div>
          <ol className="reveal grid gap-px self-end border border-line bg-line sm:grid-cols-4">
            {s.journey.map((j, i) => (
              <li key={j} className="bg-white p-5">
                <span className="font-en text-[13px] font-bold text-red">STEP {i + 1}</span>
                <p className="mt-2 text-[16px] font-semibold leading-[1.5]">{j}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-x">
          <p className="eyebrow mb-4 text-red reveal">STRATEGY</p>
          <h2 className="h-sub reveal">메디리셋의 {s.name} 마케팅 전략</h2>
          <ul className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3">
            {s.strategies.map((st, i) => (
              <li key={st.title} className="reveal bg-white p-8 md:p-10" style={{ ["--d" as string]: `${i * 70}ms` }}>
                <span className="font-en text-[40px] font-extrabold leading-none text-line">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-[21px] font-bold">{st.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.8] text-mute">{st.body}</p>
              </li>
            ))}
          </ul>
          <div className="reveal mt-10 border-l-[3px] border-red bg-white p-6 md:p-8">
            <p className="text-[15px] font-bold text-charcoal">의료광고 점검 포인트</p>
            <ul className="mt-3 space-y-1.5 text-[15px] text-ink">{s.cautions.map((c) => <li key={c}>· {c}</li>)}</ul>
            <p className="mt-4 text-[13px] text-mute">※ 콘텐츠의 의료광고 해당 여부와 사전심의 대상 여부는 게재 전 확인이 필요합니다.</p>
          </div>
          <p className="mt-8 text-[13px] text-mute">본 페이지는 진료과목별 일반적인 마케팅 전략을 설명하며, 특정 병원의 성과 사례가 아닙니다.</p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h-sub">{s.name} 마케팅에 함께 활용하는 서비스</h2>
            <ul className="mt-8 border-t border-charcoal">
              {services.filter((x) => ["diagnosis", "branding", "naver-marketing", "ai-marketing"].includes(x.slug)).map((x) => (
                <li key={x.slug} className="border-b border-line">
                  <Link href={x.slug === "ai-marketing" ? "/ai-marketing" : `/services/${x.slug}`} className="group flex items-center justify-between py-5 text-[18px] font-semibold hover:text-red">{x.title}<ArrowRight className="size-5" aria-hidden /></Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h-sub">다른 진료과 마케팅</h2>
            <ul className="mt-8 flex flex-wrap gap-2">
              {others.map((o) => <li key={o.slug}><Link href={`/specialty/${o.slug}`} className="inline-block border border-line px-4 py-2.5 text-[15px] hover:border-charcoal">{o.name}</Link></li>)}
            </ul>
            <div className="mt-10"><ArrowLink href={`/contact?topic=${s.slug}`}>{s.name} 마케팅 상담 신청</ArrowLink></div>
          </div>
        </div>
      </section>
      <CtaBand href={`/contact?topic=${s.slug}`} title={`${s.name}, 마케팅의 기준을 리셋하세요.`} />
    </>
  );
}
