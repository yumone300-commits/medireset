import Link from "next/link";
import { listPosts } from "@/lib/store";
import { deletePostAction, seedPostsAction, togglePostAction } from "../../actions";

export default async function PostsAdmin({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const sp = await searchParams;
  const posts = await listPosts();
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-bold">인사이트 관리</h1>
          <p className="mt-1 text-mute">검토를 마친 글만 &apos;공개&apos;로 전환하세요. 비공개 글은 사이트에 노출되지 않습니다.</p>
        </div>
        <div className="flex gap-2">
          {posts.length < 8 && <form action={seedPostsAction}><button className="border border-charcoal bg-white px-4 py-2 font-semibold">초기 원고 8편 불러오기(비공개)</button></form>}
          <Link href="/admin/posts/new" className="bg-red px-4 py-2 font-semibold text-white">새 글 작성</Link>
        </div>
      </div>
      {sp.saved && <p className="mt-4 bg-white p-3">저장되었습니다: {sp.saved}</p>}
      <ul className="mt-6 divide-y divide-line border border-line bg-white">
        {posts.length === 0 && <li className="p-10 text-center text-mute">등록된 글이 없습니다.</li>}
        {posts.map((p) => (
          <li key={p.slug} className="flex flex-wrap items-center gap-4 p-4">
            <span className={`px-2 py-1 text-[12px] font-semibold ${p.published ? "bg-charcoal text-white" : "bg-paper text-mute"}`}>{p.published ? "공개" : "비공개"}</span>
            <div className="min-w-0 flex-1">
              <Link href={`/admin/posts/${p.slug}`} className="font-semibold hover:text-red">{p.title}</Link>
              <p className="text-[12px] text-mute">{p.category} · /insight/{p.slug} · 수정 {new Date(p.updated_at).toLocaleDateString("ko-KR")}</p>
            </div>
            {p.published && <Link href={`/insight/${p.slug}`} target="_blank" className="text-mute underline">보기</Link>}
            <form action={togglePostAction}><input type="hidden" name="slug" value={p.slug} /><button className="border border-line px-3 py-1.5 font-semibold hover:border-charcoal">{p.published ? "비공개로 전환" : "검토 완료 · 공개"}</button></form>
            <form action={deletePostAction}><input type="hidden" name="slug" value={p.slug} /><button className="text-mute hover:text-red">삭제</button></form>
          </li>
        ))}
      </ul>
    </div>
  );
}
