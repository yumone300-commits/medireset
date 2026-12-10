import { isAdmin } from "@/lib/auth";
import { listLeads } from "@/lib/store";

export const dynamic = "force-dynamic";

const cell = (v: unknown) => {
  let s = v === null || v === undefined ? "" : Array.isArray(v) ? v.join(" | ") : typeof v === "object" ? JSON.stringify(v) : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // CSV 수식 인젝션 방지
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET(req: Request) {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  const status = new URL(req.url).searchParams.get("status");
  const leads = (await listLeads()).filter((l) => !status || l.status === status);
  const cols: [string, keyof (typeof leads)[number]][] = [
    ["신청일시", "created_at"], ["병원명", "hospital"], ["진료과목", "specialty"], ["지역", "region"], ["담당자", "manager"], ["연락처", "phone"],
    ["홈페이지", "website"], ["예산", "budget"], ["관심서비스", "interests"], ["고민", "concern"], ["문의유형", "topic"], ["자가진단점수", "selfcheck_score"],
    ["UTM", "utm"], ["참조", "referrer"], ["랜딩", "landing"], ["상태", "status"], ["영업담당", "owner"], ["다음연락", "next_contact"], ["메모", "memo"], ["동의일시", "consent_at"],
  ];
  const csv = "﻿" + [cols.map(([h]) => cell(h)).join(","), ...leads.map((l) => cols.map(([, k]) => cell(l[k])).join(","))].join("\r\n");
  const date = new Date().toISOString().slice(0, 10);
  return new Response(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="medireset-leads-${date}.csv"`, "Cache-Control": "no-store" } });
}
