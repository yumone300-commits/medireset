import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import InsightCard, { fmtDate } from "@/components/InsightCard";
import { CtaBand } from "@/components/sections";
import { getPost, listPosts } from "@/lib/store";
import { renderMarkdown } from "@/lib/markdown";
import { articleLd, breadcrumbLd, buildMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await listPosts({ publishedOnly: true }).catch(() => []);
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p || !p.published) return { title: "인사이트", robots: { index: false } };
  return buildMetadata({ title: p.title, description: p.description, path: `/insight/${p.slug}`, type: "article", publishedTime: p.published_at || undefined, modifiedTime: p.updated_at, image: p.cover || undefined });
}

export default async function InsightDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p || !p.published) notFound(); // 검토 완료(공개)된 콘텐츠만 노출
  const all = await listPosts({ publishedOnly: true });
  const related = all.filter((x) => x.slug !== p.slug).sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0, 3);

  return (
    <>
      <JsonLd data={[articleLd(p), breadcrumbLd([{ name: "인사이트", path: "/insight" }, { name: p.title, path: `/insight/${p.slug}` }])]} />
      <article>
        <header className="border-b border-line bg-paper pb-14 pt-36 md:pt-44">
          <div className="container-x max-w-[880px]!">
            <nav aria-label="현재 위치" className="mb-8 text-[13px] text-mute"><Link href="/" className="hover:text-red">홈</Link> / <Link href="/insight" className="hover:text-red">인사이트</Link></nav>
            <p className="text-[14px] font-semibold text-red">{p.category}</p>
            <h1 className="mt-4 text-[clamp(30px,4vw,48px)] font-bold leading-[1.3]">{p.title}</h1>
            <p className="mt-5 text-[18px] leading-[1.75] text-mute">{p.description}</p>
            <dl className="mt-8 flex flex-wrap gap-x-6 gap-y-1 text-[14px] text-mute">
              <div className="flex gap-2"><dt>작성자</dt><dd className="font-semibold text-charcoal">{p.author}</dd></div>
              <div className="flex gap-2"><dt>작성일</dt><dd><time dateTime={p.published_at || p.updated_at}>{fmtDate(p.published_at || p.updated_at)}</time></dd></div>
              <div className="flex gap-2"><dt>수정일</dt><dd><time dateTime={p.updated_at}>{fmtDate(p.updated_at)}</time></dd></div>
            </dl>
          </div>
        </header>
        <div className="container-x max-w-[880px]! py-16 md:py-20">
          {p.cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.cover} alt={p.title} width={1200} height={630} className="mb-12 block h-auto w-full border border-line" />
          )}
          <div className="prose-mr" dangerouslySetInnerHTML={{ __html: renderMarkdown(p.body) }} />
          {p.naver_url && <p className="mt-12 border-t border-line pt-6 text-[15px]">이 글은 <a href={p.naver_url} target="_blank" rel="noopener noreferrer" className="font-semibold text-red underline underline-offset-4">메디리셋 네이버 블로그</a>에서도 볼 수 있습니다.</p>}
          <div className="mt-12 border border-line p-6 text-[14px] text-mute">작성: {p.author} (메디리셋 · (주)염원컴퍼니 대표). 본 콘텐츠는 병원 마케팅에 관한 일반 정보이며, 의료·법률 자문이 아닙니다.</div>
        </div>
      </article>
      {related.length > 0 && (
        <section className="border-t border-line py-16 md:py-24">
          <div className="container-x">
            <h2 className="h-sub">관련 인사이트</h2>
            <ul className="mt-10 grid gap-10 md:grid-cols-3">{related.map((r) => <li key={r.slug}><InsightCard post={r} /></li>)}</ul>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
