import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CtaBand, PageHero } from "@/components/sections";
import ArrowLink from "@/components/ArrowLink";
import JsonLd from "@/components/JsonLd";
import { services } from "@/lib/content";
import { breadcrumbLd, buildMetadata, serviceLd } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return buildMetadata({
    title: `${s.title} — 병원 ${s.title.replace("병원 ", "")} 서비스`,
    description: `${s.lead} ${s.items.join(", ")}. 메디리셋의 병원 전문 ${s.title} 서비스를 소개합니다.`,
    path: `/services/${s.slug}`,
    // AI 검색 마케팅은 /ai-marketing 을 대표 URL로 사용 (중복 방지)
    canonical: s.slug === "ai-marketing" ? "/ai-marketing" : undefined,
  });
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const related = s.related.map((r) => services.find((x) => x.slug === r)!).filter(Boolean);

  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "서비스", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]), serviceLd({ name: s.title, description: s.why, path: `/services/${s.slug}`, serviceType: `병원 ${s.title}` })]} />
      <PageHero
        eyebrow={`SERVICE ${s.no} — ${s.en}`}
        title={s.title}
        desc={s.lead}
        crumbs={[{ name: "서비스", href: "/services" }, { name: s.title, href: `/services/${s.slug}` }]}
      />

      {s.slug === "ai-marketing" && (
        <div className="container-x pt-10">
          <p className="border-l-[3px] border-red bg-paper px-5 py-4 text-[15px]">AI 검색 마케팅의 전체 내용은 <Link href="/ai-marketing" className="font-semibold text-red underline underline-offset-4">AI 검색 마케팅 대표 페이지</Link>에서 자세히 확인하실 수 있습니다.</p>
        </div>
      )}

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal">
            <p className="eyebrow mb-4 text-red">WHY</p>
            <h2 className="h-sub">왜 필요한가요?</h2>
            <p className="mt-6 text-[17px] leading-[1.9] text-ink">{s.why}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {s.items.map((it) => <li key={it} className="border border-charcoal/20 px-3 py-1.5 text-[14px]">{it}</li>)}
            </ul>
          </div>
          <div className="reveal">
            <p className="eyebrow mb-4 text-red">HOW</p>
            <h2 className="h-sub">메디리셋은 이렇게 진행합니다.</h2>
            <ol className="mt-6 border-t border-charcoal">
              {s.approach.map((a, i) => (
                <li key={a.title} className="grid grid-cols-[48px_1fr] gap-4 border-b border-line py-6">
                  <span className="font-en text-[15px] font-bold text-red">{String(i + 1).padStart(2, "0")}</span>
                  <div><h3 className="text-[19px] font-bold">{a.title}</h3><p className="mt-2 text-[15px] leading-[1.8] text-mute">{a.body}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-white md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="reveal">
            <p className="eyebrow mb-4 text-red">DELIVERABLES</p>
            <h2 className="h-sub text-white!">제공 결과물</h2>
            <p className="mt-4 text-[15px] text-white/60">세부 범위는 병원 상황과 협의에 따라 조정됩니다.</p>
          </div>
          <ul className="reveal grid gap-px bg-white/15 sm:grid-cols-2">
            {s.deliverables.map((d, i) => (
              <li key={d} className="bg-charcoal p-6"><span className="font-en text-[13px] font-bold text-red">{String(i + 1).padStart(2, "0")}</span><p className="mt-2 text-[18px] font-semibold">{d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="h-sub reveal">함께 보면 좋은 서비스</h2>
            <ArrowLink href={`/contact?topic=${s.slug}`}>{s.title} 상담 신청</ArrowLink>
          </div>
          <ul className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} className="bg-white">
                <Link href={r.slug === "ai-marketing" ? "/ai-marketing" : `/services/${r.slug}`} className="group flex h-full flex-col justify-between gap-8 p-8 hover:bg-paper">
                  <span className="font-en text-[13px] font-semibold text-mute">{r.no} — {r.en}</span>
                  <span className="flex items-center justify-between text-[22px] font-bold group-hover:text-red">{r.title}<ArrowRight className="size-5" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand href={`/contact?topic=${s.slug}`} />
    </>
  );
}
