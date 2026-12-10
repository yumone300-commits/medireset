import JsonLd from "@/components/JsonLd";
import InsightCard from "@/components/InsightCard";
import { CtaBand, PageHero } from "@/components/sections";
import { getSite } from "@/lib/site";
import { listPosts } from "@/lib/store";
import { insightTopics } from "@/lib/insights-seed";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "병원 마케팅 인사이트",
  description: "병원 마케팅 대행사 선택, 병원 블로그, AI 검색, 네이버 플레이스, 광고 효율, 병원 브랜딩, 의료광고까지. 메디리셋이 전하는 병원 마케팅 인사이트.",
  path: "/insight",
});

export default async function InsightPage() {
  const [posts, site] = await Promise.all([listPosts({ publishedOnly: true }), getSite()]);
  const categories = Array.from(new Set(posts.map((p) => p.category)));
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "인사이트", path: "/insight" }])} />
      <PageHero eyebrow="INSIGHT" title={<>병원 마케팅의 변화,<br />메디리셋이 전합니다.</>} desc={categories.length ? `카테고리: ${categories.join(" · ")}` : undefined} crumbs={[{ name: "인사이트", href: "/insight" }]} />
      <section className="py-16 md:py-24">
        <div className="container-x">
          {posts.length ? (
            <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => <li key={p.slug}><InsightCard post={p} /></li>)}
            </ul>
          ) : (
            <div className="border-t-2 border-charcoal">
              <p className="py-5 text-[15px] text-mute">검토를 마친 인사이트가 순차적으로 발행됩니다. 발행 예정 주제는 다음과 같습니다.</p>
              <ul>
                {insightTopics.map((t, i) => <li key={t} className="flex gap-4 border-t border-line py-5 text-[18px] font-semibold"><span className="font-en text-[14px] text-red">{String(i + 1).padStart(2, "0")}</span>{t}</li>)}
              </ul>
            </div>
          )}
          {site.social.blog && (
            <p className="mt-14 text-[15px]">더 많은 이야기는 <a href={site.social.blog} target="_blank" rel="noopener noreferrer" className="font-semibold text-red underline underline-offset-4">메디리셋 공식 네이버 블로그</a>에서 확인하세요.</p>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
