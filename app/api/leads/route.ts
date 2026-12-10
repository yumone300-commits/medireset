import { NextResponse } from "next/server";
import { createLead } from "@/lib/store";
import { normalizeLead, validateLead, type LeadInput } from "@/lib/leads";

export const dynamic = "force-dynamic";

// 간단한 IP 기반 속도 제한 (서버리스 인스턴스별). 운영 시 WAF/Upstash 등으로 보강 권장.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 5;
}

async function notify(lead: { hospital: string; manager: string; phone: string; specialty: string | null; interests: string[] }) {
  const key = process.env.RESEND_API_KEY, to = process.env.LEAD_NOTIFY_TO, from = process.env.LEAD_NOTIFY_FROM;
  if (!key || !to || !from) return "skipped" as const;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from, to: [to],
      subject: `[메디리셋] 신규 상담 신청 — ${lead.hospital}`,
      text: `병원명: ${lead.hospital}\n진료과목: ${lead.specialty || "-"}\n담당자: ${lead.manager}\n연락처: ${lead.phone}\n관심 서비스: ${lead.interests.join(", ") || "-"}\n\n관리자 페이지에서 상세 내용을 확인하세요.`,
    }),
  });
  if (!res.ok) throw new Error(`notify ${res.status}`);
  return "sent" as const;
}

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  let body: Partial<LeadInput>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "잘못된 요청입니다." }, { status: 400 });
  }
  // 스팸 방지: 허니팟 + 최소 작성 시간
  if (body.hp || (typeof body.startedAt === "number" && Date.now() - body.startedAt < 2500)) {
    return NextResponse.json({ ok: false, error: "요청을 처리할 수 없습니다. 잠시 후 다시 시도해 주세요." }, { status: 400 });
  }
  if (limited(ip)) return NextResponse.json({ ok: false, error: "짧은 시간에 요청이 많습니다. 잠시 후 다시 시도해 주세요." }, { status: 429 });

  const { ok, errors } = validateLead(body);
  if (!ok) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const data = normalizeLead(body);
  try {
    await createLead(data);
  } catch (e) {
    console.error("[lead] save failed", e);
    return NextResponse.json({ ok: false, error: "신청 정보를 저장하지 못했습니다. 잠시 후 다시 시도하시거나 다른 방법으로 연락해 주세요." }, { status: 500 });
  }
  let notified: "sent" | "skipped" | "failed" = "skipped";
  try {
    notified = await notify(data);
  } catch (e) {
    notified = "failed";
    console.error("[lead] notify failed", e);
  }
  if (process.env.LEAD_REQUIRE_NOTIFY === "true" && notified !== "sent") {
    // 저장은 되었으나 알림 실패 — 관리자 화면에서 확인 가능
    return NextResponse.json({ ok: false, error: "신청은 접수되었으나 담당자 알림 처리에 실패했습니다. 확인 후 연락드리겠습니다." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
