import { getPost } from "@/lib/store";
import { savePostAction } from "../../../actions";

export default async function EditPost({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ error?: string }> }) {
  const { slug } = await params;
  const sp = await searchParams;
  const p = slug === "new" ? null : await getPost(slug);
  const input = "mt-1 block w-full border border-line bg-white px-3 py-2 text-[15px] text-charcoal";
  return (
    <form action={savePostAction} className="max-w-[900px] space-y-4">
      <h1 className="text-[24px] font-bold">{p ? "글 수정" : "새 글 작성"}</h1>
      {sp.error && <p className="bg-white p-3 text-red">제목을 입력해 주세요.</p>}
      <input type="hidden" name="original_slug" value={p?.slug || ""} />
      <label className="block font-semibold">제목<input name="title" required defaultValue={p?.title} className={input} /></label>
      <label className="block font-semibold">URL 슬러그 (영문·숫자·하이픈)<input name="slug" defaultValue={p?.slug} placeholder="hospital-marketing-tips" className={input} /></label>
      <label className="block font-semibold">요약 (메타 설명, 160자 내외)<textarea name="description" rows={2} defaultValue={p?.description} className={input} /></label>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block font-semibold">카테고리<input name="category" defaultValue={p?.category} className={input} /></label>
        <label className="block font-semibold">작성자<input name="author" defaultValue={p?.author || "염혜단"} className={input} /></label>
        <label className="block font-semibold">네이버 블로그 원문 URL<input name="naver_url" type="url" defaultValue={p?.naver_url || ""} className={input} /></label>
      </div>
      <label className="block font-semibold">본문 <span className="font-normal text-mute">(## 소제목, ### 작은 제목, - 목록, 1. 번호 목록, &gt; 인용, **굵게**, [링크](https://...))</span>
        <textarea name="body" rows={24} defaultValue={p?.body} className={`${input} font-mono text-[14px]`} />
      </label>
      <label className="flex items-center gap-2 font-semibold"><input type="checkbox" name="published" defaultChecked={p?.published} className="size-4 accent-[#E51C32]" /> 검토 완료 — 사이트에 공개</label>
      <button className="h-11 bg-red px-8 font-semibold text-white">저장</button>
    </form>
  );
}
