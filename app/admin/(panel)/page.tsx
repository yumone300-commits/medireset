import Link from "next/link";
import { listLeads } from "@/lib/store";
import { leadStatuses } from "@/lib/content";
import { siteConfig } from "@/site.config";
import { deleteLeadAction, purgeLeadsAction, updateLeadAction } from "../actions";

const fmt = (iso: string) => new Date(iso).toLocaleString("ko-KR", { timeZone: "Asia/Seoul", year: "2-digit", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
const source = (l: { utm: Record<string, string>; referrer: string | null }) =>
  l.utm?.utm_source ? `${l.utm.utm_source}${l.utm.utm_medium ? ` / ${l.utm.utm_medium}` : ""}${l.utm.utm_campaign ? ` · ${l.utm.utm_campaign}` : ""}` : l.referrer ? safeHost(l.referrer) : "직접 유입";
const safeHost = (u: string) => { try { return new URL(u).host; } catch { return u; } };

export default async function LeadsAdmin({ searchParams }: { searchParams: Promise<{ status?: string; q?: string; purged?: string }> }) {
  const sp = await searchParams;
  const all = await listLeads();
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });
  const counts = Object.fromEntries(leadStatuses.map((s) => [s, all.filter((l) => l.status === s).length]));
  const q = (sp.q || "").trim();
  const leads = all.filter((l) => (!sp.status || l.status === sp.status) && (!q || [l.hospital, l.manager, l.phone, l.region, l.specialty].join(" ").includes(q)));
  const due = all.filter((l) => l.next_contact && l.next_contact <= today && !["계약 완료", "미계약"].includes(l.status));

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-bold">상담 관리</h1>
          <p className="mt-1 text-mute">총 {all.length}건 · 연락 예정 도래 {due.length}건</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`/api/admin/leads-csv${sp.status ? `?status=${encodeURIComponent(sp.status)}` : ""}`} className="border border-charcoal bg-white px-4 py-2 font-semibold hover:bg-charcoal hover:text-white">CSV 내보내기</a>
          <form action={purgeLeadsAction}>
            <button className="border border-line bg-white px-4 py-2 text-mute hover:border-red hover:text-red" title={`${siteConfig.leadRetentionDays}일 경과 데이터 파기`}>보유기간 경과 데이터 파기</button>
          </form>
        </div>
      </div>
      {sp.purged && <p className="mt-4 bg-white p-3">보유기간이 지난 상담 {sp.purged}건을 파기했습니다.</p>}

      <div className="mt-6 flex flex-wrap gap-1">
        <Link href="/admin" className={`px-3 py-1.5 font-semibold ${!sp.status ? "bg-charcoal text-white" : "bg-white"}`}>전체 {all.length}</Link>
        {leadStatuses.map((s) => (
          <Link key={s} href={`/admin?status=${encodeURIComponent(s)}`} className={`px-3 py-1.5 font-semibold ${sp.status === s ? "bg-charcoal text-white" : "bg-white"}`}>{s} {counts[s]}</Link>
        ))}
      </div>
      <form className="mt-3 flex gap-2">
        {sp.status && <input type="hidden" name="status" value={sp.status} />}
        <input name="q" defaultValue={q} placeholder="병원명·담당자·연락처·지역 검색" className="h-10 w-full max-w-[360px] border border-line bg-white px-3" />
        <button className="h-10 bg-charcoal px-4 font-semibold text-white">검색</button>
      </form>

      <div className="mt-6 overflow-x-auto border border-line bg-white">
        <table className="w-full min-w-[1100px] text-left">
          <thead className="border-b border-line bg-paper text-[13px] text-mute">
            <tr>{["신청일", "병원명", "진료과목", "지역", "담당자", "연락처", "관심 서비스", "예산", "유입 경로", "상태", "다음 연락"].map((h) => <th key={h} className="px-3 py-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {leads.length === 0 && <tr><td colSpan={11} className="px-3 py-16 text-center text-mute">상담 신청 내역이 없습니다.</td></tr>}
            {leads.map((l) => (
              <tr key={l.id} className="border-b border-line align-top">
                <td className="whitespace-nowrap px-3 py-3 text-mute">{fmt(l.created_at)}</td>
                <td className="px-3 py-3">
                  <details>
                    <summary className="cursor-pointer font-semibold text-charcoal hover:text-red">{l.hospital}</summary>
                    <div className="mt-3 w-[min(560px,80vw)] space-y-3 border-t border-line pt-3">
                      {l.website && <p><span className="text-mute">홈페이지</span> <a href={/^https?:/.test(l.website) ? l.website : `https://${l.website}`} target="_blank" rel="noopener noreferrer" className="underline">{l.website}</a></p>}
                      {l.concern && <p className="whitespace-pre-wrap"><span className="text-mute">고민</span><br />{l.concern}</p>}
                      <p className="text-mute">문의 유형: {l.topic || "일반"}{l.selfcheck_score !== null ? ` · 자가진단 ${l.selfcheck_score}점` : ""} · 랜딩: {l.landing || "-"} · 동의: {fmt(l.consent_at)}</p>
                      <form action={updateLeadAction} className="grid grid-cols-2 gap-2">
                        <input type="hidden" name="id" value={l.id} />
                        <label className="text-[12px] text-mute">영업 상태
                          <select name="status" defaultValue={l.status} className="mt-1 block h-9 w-full border border-line px-2 text-[14px] text-charcoal">{leadStatuses.map((s) => <option key={s}>{s}</option>)}</select>
                        </label>
                        <label className="text-[12px] text-mute">다음 연락 예정일
                          <input type="date" name="next_contact" defaultValue={l.next_contact || ""} className="mt-1 block h-9 w-full border border-line px-2 text-[14px] text-charcoal" />
                        </label>
                        <label className="col-span-2 text-[12px] text-mute">영업 담당자
                          <input name="owner" defaultValue={l.owner || ""} className="mt-1 block h-9 w-full border border-line px-2 text-[14px] text-charcoal" />
                        </label>
                        <label className="col-span-2 text-[12px] text-mute">메모
                          <textarea name="memo" defaultValue={l.memo || ""} rows={3} className="mt-1 block w-full border border-line p-2 text-[14px] text-charcoal" />
                        </label>
                        <button className="h-9 bg-red font-semibold text-white">저장</button>
                      </form>
                      <form action={deleteLeadAction}><input type="hidden" name="id" value={l.id} /><button className="text-[12px] text-mute underline hover:text-red">이 상담 데이터 삭제(파기)</button></form>
                    </div>
                  </details>
                </td>
                <td className="px-3 py-3">{l.specialty || "-"}</td>
                <td className="px-3 py-3">{l.region || "-"}</td>
                <td className="px-3 py-3">{l.manager}</td>
                <td className="whitespace-nowrap px-3 py-3"><a href={`tel:${l.phone}`} className="underline">{l.phone}</a></td>
                <td className="px-3 py-3 text-[13px]">{l.interests.join(", ") || "-"}</td>
                <td className="px-3 py-3 text-[13px]">{l.budget || "-"}</td>
                <td className="px-3 py-3 text-[13px] text-mute">{source(l)}</td>
                <td className="px-3 py-3"><span className={`whitespace-nowrap px-2 py-1 text-[12px] font-semibold ${l.status === "신규 문의" ? "bg-red text-white" : l.status === "계약 완료" ? "bg-charcoal text-white" : "bg-paper"}`}>{l.status}</span></td>
                <td className={`whitespace-nowrap px-3 py-3 ${l.next_contact && l.next_contact <= today ? "font-bold text-red" : ""}`}>{l.next_contact || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
