import { budgetOptions, interestOptions, specialtyOptions } from "./content";

export type LeadInput = {
  hospital: string; specialty?: string; region?: string; manager: string; phone: string; website?: string;
  budget?: string; concern?: string; interests?: string[]; consent: boolean; topic?: string; score?: number | string | null;
  utm?: Record<string, string>; referrer?: string | null; landing?: string | null; hp?: string; startedAt?: number;
};

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "");

/** 서버·클라이언트 공용 검증. 오류 메시지 맵을 반환합니다. */
export function validateLead(input: Partial<LeadInput>) {
  const errors: Record<string, string> = {};
  const hospital = clean(input.hospital, 80);
  const manager = clean(input.manager, 40);
  const phone = clean(input.phone, 20);
  const website = clean(input.website, 200);
  if (hospital.length < 2) errors.hospital = "병원명을 입력해 주세요.";
  if (manager.length < 2) errors.manager = "담당자명을 입력해 주세요.";
  const digits = phone.replace(/\D/g, "");
  if (!/^0\d{8,10}$/.test(digits)) errors.phone = "연락 가능한 전화번호를 입력해 주세요. (예: 010-1234-5678)";
  if (website && !/^(https?:\/\/)?[\w.-]+\.[a-z가-힣]{2,}(\/.*)?$/i.test(website)) errors.website = "홈페이지 주소 형식을 확인해 주세요.";
  if (!input.consent) errors.consent = "개인정보 수집 및 이용에 동의해 주세요.";
  return { errors, ok: Object.keys(errors).length === 0 };
}

export function normalizeLead(input: Partial<LeadInput>) {
  const pickFrom = (v: unknown, list: readonly string[]) => (typeof v === "string" && list.includes(v) ? v : null);
  const utm: Record<string, string> = {};
  if (input.utm && typeof input.utm === "object") {
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
      const v = clean((input.utm as Record<string, unknown>)[k], 120);
      if (v) utm[k] = v;
    }
  }
  const scoreNum = Number(input.score);
  const phoneDigits = clean(input.phone, 20).replace(/\D/g, "");
  const phone = phoneDigits.length === 11 ? phoneDigits.replace(/(\d{3})(\d{4})(\d{4})/, "$1-$2-$3") : phoneDigits.length === 10 ? phoneDigits.replace(/(\d{2,3})(\d{3,4})(\d{4})/, "$1-$2-$3") : phoneDigits;
  return {
    hospital: clean(input.hospital, 80),
    specialty: pickFrom(input.specialty, specialtyOptions),
    region: clean(input.region, 60) || null,
    manager: clean(input.manager, 40),
    phone,
    website: clean(input.website, 200) || null,
    budget: pickFrom(input.budget, budgetOptions),
    concern: clean(input.concern, 2000) || null,
    interests: Array.isArray(input.interests) ? input.interests.filter((i) => interestOptions.includes(i)).slice(0, 10) : [],
    topic: clean(input.topic, 40) || null,
    selfcheck_score: Number.isFinite(scoreNum) && scoreNum >= 0 && scoreNum <= 100 ? Math.round(scoreNum) : null,
    utm,
    referrer: clean(input.referrer, 300) || null,
    landing: clean(input.landing, 200) || null,
    consent_at: new Date().toISOString(),
  };
}
