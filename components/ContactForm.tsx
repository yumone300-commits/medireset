"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { budgetOptions, interestOptions, specialtyOptions } from "@/lib/content";
import { validateLead } from "@/lib/leads";
import { readAttribution, track } from "@/lib/track";

const topicToInterest: Record<string, string> = {
  opening: "개원 마케팅", "ai-search": "AI 검색 마케팅", selfcheck: "마케팅 정밀진단", diagnosis: "마케팅 정밀진단",
  branding: "병원 브랜딩", "naver-marketing": "네이버 마케팅", "google-marketing": "구글 마케팅", "ai-marketing": "AI 검색 마케팅",
  website: "홈페이지·랜딩페이지", "social-marketing": "SNS·영상 마케팅", performance: "성과관리",
};
const specialtyFromTopic: Record<string, string> = {
  dermatology: "피부과", "plastic-surgery": "성형외과", dental: "치과", orthopedics: "정형외과", ophthalmology: "안과",
  "internal-medicine": "내과", "korean-medicine": "한의원", "health-screening": "검진센터", "other-specialty": "기타",
};

type Status = "idle" | "sending" | "done" | "error";

export default function ContactForm({ invert = false }: { invert?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [topic, setTopic] = useState<string>("");
  const [score, setScore] = useState<string | null>(null);
  const [interests, setInterests] = useState<string[]>([]);
  const [specialty, setSpecialty] = useState("");
  const startedAt = useRef<number>(0);

  useEffect(() => {
    startedAt.current = Date.now();
    const sp = new URLSearchParams(window.location.search);
    const t = sp.get("topic") || "";
    setTopic(t);
    setScore(sp.get("score"));
    if (topicToInterest[t]) setInterests([topicToInterest[t]]);
    if (specialtyFromTopic[t]) setSpecialty(specialtyFromTopic[t]);
  }, []);

  const toggle = (v: string) => setInterests((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const attr = readAttribution();
    const payload = {
      hospital: String(fd.get("hospital") || ""),
      specialty: String(fd.get("specialty") || ""),
      region: String(fd.get("region") || ""),
      manager: String(fd.get("manager") || ""),
      phone: String(fd.get("phone") || ""),
      website: String(fd.get("website") || ""),
      budget: String(fd.get("budget") || ""),
      concern: String(fd.get("concern") || ""),
      interests,
      consent: fd.get("consent") === "on",
      topic, score,
      utm: attr.utm, referrer: attr.referrer, landing: attr.landing,
      hp: String(fd.get("company_url") || ""),
      startedAt: startedAt.current,
    };
    const v = validateLead(payload);
    setErrors(v.errors);
    if (!v.ok) {
      const first = Object.keys(v.errors)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("done");
        track("generate_lead", { form: "contact", topic: topic || "general", interest_count: interests.length });
        return;
      }
      if (json.errors) setErrors(json.errors);
      setStatus("error");
      setMessage(json.error || "입력 내용을 확인해 주세요.");
    } catch {
      setStatus("error");
      setMessage("네트워크 오류로 신청을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.");
    }
  }

  const t = invert
    ? { label: "text-white", input: "border-white/40 bg-transparent text-white placeholder:text-white/50 focus:border-white", hint: "text-white/70", err: "text-white bg-black/25 px-2 py-0.5", chipOn: "bg-white text-red border-white", chipOff: "border-white/40 text-white hover:border-white" }
    : { label: "text-charcoal", input: "border-line bg-white text-charcoal placeholder:text-[#aaa] focus:border-charcoal", hint: "text-mute", err: "text-red", chipOn: "bg-charcoal text-white border-charcoal", chipOff: "border-line text-ink hover:border-charcoal" };

  if (status === "done") {
    return (
      <div role="status" aria-live="polite" className={`border p-10 ${invert ? "border-white/40 text-white" : "border-charcoal"}`}>
        <span className={`flex size-14 items-center justify-center ${invert ? "bg-white text-red" : "bg-red text-white"}`}><Check className="size-7" aria-hidden /></span>
        <h3 className={`mt-6 text-[28px] font-bold ${invert ? "text-white!" : ""}`}>진단 신청이 접수되었습니다.</h3>
        <p className={`mt-3 text-[16px] leading-[1.8] ${t.hint}`}>남겨 주신 연락처로 담당자가 확인 후 연락드리겠습니다. 감사합니다.</p>
      </div>
    );
  }

  const field = (name: string, label: string, required = false, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`f-${name}`} className={`mb-2 block text-[14px] font-semibold ${t.label}`}>
        {label} {required ? <span aria-hidden>*</span> : <span className={`font-normal ${t.hint}`}>(선택)</span>}
      </label>
      <input id={`f-${name}`} name={name} required={required} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `e-${name}` : undefined} className={`h-[52px] w-full border px-4 text-[16px] outline-none transition-colors ${t.input}`} {...props} />
      {errors[name] && <p id={`e-${name}`} className={`mt-2 inline-block text-[13px] ${t.err}`}>{errors[name]}</p>}
    </div>
  );

  const select = (name: string, label: string, options: readonly string[], value?: string, onChange?: (v: string) => void) => (
    <div>
      <label htmlFor={`f-${name}`} className={`mb-2 block text-[14px] font-semibold ${t.label}`}>{label} <span className={`font-normal ${t.hint}`}>(선택)</span></label>
      <select id={`f-${name}`} name={name} {...(onChange ? { value, onChange: (e) => onChange(e.target.value) } : { defaultValue: "" })} className={`h-[52px] w-full appearance-none border px-4 text-[16px] outline-none ${t.input} ${invert ? "[&>option]:text-charcoal" : ""}`}>
        <option value="">선택해 주세요</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {score && <p className={`border px-4 py-3 text-[14px] ${invert ? "border-white/40 text-white" : "border-line text-ink"}`}>자가진단 결과 <strong>{score}점</strong>이 함께 전달됩니다.</p>}
      <div className="grid gap-6 md:grid-cols-2">
        {field("hospital", "병원명", true, { autoComplete: "organization", placeholder: "예) 메디리셋의원" })}
        {select("specialty", "진료과목", specialtyOptions, specialty, setSpecialty)}
        {field("region", "지역", false, { placeholder: "예) 서울 강남구" })}
        {field("manager", "담당자명", true, { autoComplete: "name", placeholder: "성함 / 직함" })}
        {field("phone", "연락처", true, { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "010-0000-0000" })}
        {field("website", "홈페이지 주소", false, { type: "url", inputMode: "url", placeholder: "https://" })}
        {select("budget", "월 마케팅 예산 범위", budgetOptions)}
      </div>
      <fieldset>
        <legend className={`mb-3 text-[14px] font-semibold ${t.label}`}>관심 서비스 <span className={`font-normal ${t.hint}`}>(선택, 복수 선택 가능)</span></legend>
        <div className="flex flex-wrap gap-2">
          {interestOptions.map((o) => {
            const on = interests.includes(o);
            return (
              <button key={o} type="button" aria-pressed={on} onClick={() => toggle(o)} className={`h-10 border px-4 text-[14px] font-medium transition-colors ${on ? t.chipOn : t.chipOff}`}>{o}</button>
            );
          })}
        </div>
      </fieldset>
      <div>
        <label htmlFor="f-concern" className={`mb-2 block text-[14px] font-semibold ${t.label}`}>현재 마케팅 고민 <span className={`font-normal ${t.hint}`}>(선택)</span></label>
        <textarea id="f-concern" name="concern" rows={4} maxLength={2000} placeholder="현재 운영 중인 마케팅, 고민되는 점을 자유롭게 적어 주세요. 환자 개인정보는 입력하지 마세요." className={`w-full border p-4 text-[16px] outline-none ${t.input}`} />
      </div>
      {/* 허니팟 */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>회사 홈페이지<input name="company_url" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className={`border p-5 text-[13px] leading-[1.75] ${invert ? "border-white/30 text-white/85" : "border-line text-ink"}`}>
        <p className="font-semibold">개인정보 수집 및 이용 안내</p>
        <ul className="mt-2 list-disc pl-5">
          <li>수집 항목: 병원명, 담당자명, 연락처 (필수) / 진료과목, 지역, 홈페이지 주소, 예산 범위, 고민 내용, 관심 서비스 (선택)</li>
          <li>이용 목적: 마케팅 진단 및 상담 문의 응대, 서비스 제안</li>
          <li>보유 기간: 상담 종료 후 3년 또는 삭제 요청 시까지 (관련 법령에 따른 보존 의무가 있는 경우 해당 기간)</li>
          <li>동의를 거부할 수 있으나, 거부 시 상담 신청이 제한됩니다. <Link href="/privacy" className="underline">개인정보처리방침</Link></li>
        </ul>
        <label htmlFor="f-consent" className="mt-4 flex cursor-pointer items-center gap-3 text-[15px] font-semibold">
          <input id="f-consent" type="checkbox" name="consent" className="size-5 accent-[#E51C32]" aria-invalid={!!errors.consent} />
          개인정보 수집 및 이용에 동의합니다. (필수)
        </label>
        {errors.consent && <p className={`mt-2 inline-block text-[13px] ${t.err}`}>{errors.consent}</p>}
      </div>
      {status === "error" && <p role="alert" className={`text-[15px] font-semibold ${t.err}`}>{message}</p>}
      <button type="submit" disabled={status === "sending"} className={`arrow-move inline-flex h-[64px] w-full items-center justify-center gap-3 text-[17px] font-bold transition-colors disabled:opacity-60 md:w-auto md:px-12 ${invert ? "bg-white text-red hover:bg-charcoal hover:text-white" : "bg-red text-white hover:bg-red-dark"}`}>
        {status === "sending" ? "신청 정보를 저장하는 중…" : <>병원 마케팅 진단 신청 <ArrowRight className="size-5" aria-hidden /></>}
      </button>
    </form>
  );
}
