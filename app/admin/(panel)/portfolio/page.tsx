import { listPortfolio } from "@/lib/store";
import { specialtyOptions } from "@/lib/content";
import { deletePortfolioAction, savePortfolioAction } from "../../actions";

const input = "mt-1 block w-full border border-line bg-white px-3 py-2 text-[15px]";

export default async function PortfolioAdmin() {
  const items = await listPortfolio();
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
      <div>
        <h1 className="text-[24px] font-bold">포트폴리오 관리</h1>
        <p className="mt-1 text-mute">병원의 게재 동의를 받은 실제 사례만 공개할 수 있습니다. 공개된 사례가 없으면 사이트의 사례 섹션은 자동으로 숨겨집니다.</p>
        <ul className="mt-6 divide-y divide-line border border-line bg-white">
          {items.length === 0 && <li className="p-10 text-center text-mute">등록된 사례가 없습니다.</li>}
          {items.map((it) => (
            <li key={it.id} className="p-4">
              <details>
                <summary className="flex cursor-pointer items-center gap-3"><span className={`px-2 py-1 text-[12px] font-semibold ${it.published ? "bg-charcoal text-white" : "bg-paper text-mute"}`}>{it.published ? "공개" : "비공개"}</span><span className="font-semibold">{it.title}</span><span className="text-mute">{it.specialty}</span></summary>
                <PortfolioForm item={it} />
                <form action={deletePortfolioAction} className="mt-2"><input type="hidden" name="id" value={it.id} /><button className="text-[12px] text-mute underline hover:text-red">삭제</button></form>
              </details>
            </li>
          ))}
        </ul>
      </div>
      <div><h2 className="text-[18px] font-bold">새 사례 등록</h2><PortfolioForm /></div>
    </div>
  );
}

function PortfolioForm({ item }: { item?: Awaited<ReturnType<typeof listPortfolio>>[number] }) {
  return (
    <form action={savePortfolioAction} className="mt-4 space-y-3 border border-line bg-white p-5">
      {item && <><input type="hidden" name="id" value={item.id} /><input type="hidden" name="created_at" value={item.created_at} /></>}
      <label className="block font-semibold">제목<input name="title" required defaultValue={item?.title} className={input} /></label>
      <label className="block font-semibold">진료과목<select name="specialty" defaultValue={item?.specialty || ""} className={input}><option value="">선택</option>{specialtyOptions.map((s) => <option key={s}>{s}</option>)}</select></label>
      <label className="block font-semibold">요약<textarea name="summary" rows={2} defaultValue={item?.summary} className={input} /></label>
      <label className="block font-semibold">상세 내용<textarea name="body" rows={5} defaultValue={item?.body} className={input} /></label>
      <label className="block font-semibold">대표 이미지 URL<input name="image_url" type="url" defaultValue={item?.image_url || ""} className={input} /></label>
      <label className="flex items-center gap-2 font-semibold"><input type="checkbox" name="consent_confirmed" defaultChecked={item?.consent_confirmed} className="size-4 accent-[#E51C32]" /> 병원의 사례 게재 동의를 받았으며, 수치는 실제 데이터로 확인했습니다.</label>
      <label className="flex items-center gap-2 font-semibold"><input type="checkbox" name="published" defaultChecked={item?.published} className="size-4 accent-[#E51C32]" /> 사이트에 공개 (게재 동의 확인 시에만 적용)</label>
      <button className="h-10 bg-red px-6 font-semibold text-white">저장</button>
    </form>
  );
}
