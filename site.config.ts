/**
 * MEDIRESET 사이트 설정 파일
 * ------------------------------------------------------------
 * 브랜드명·도메인·회사 정보는 상표권/도메인 확정 전이므로
 * 이 파일 한 곳에서 일괄 변경합니다.
 *
 * - 값이 null 인 항목은 "미확정"으로 간주하여 공개 화면에 노출하지 않습니다.
 * - 관리자 페이지(/admin/settings)에서 저장한 값이 있으면 그 값이 우선합니다.
 */

export const siteConfig = {
  brand: {
    nameKo: "메디리셋",
    nameEn: "MEDIRESET",
    /** 워드마크 분리: 앞부분(차콜) + 뒷부분(레드) + 마침표 */
    wordmark: { front: "MEDI", back: "RESET", dot: "." },
    tagline: "MEDICAL MARKETING & STRATEGY",
    slogan: "병원 마케팅의 기준을 리셋하다.",
    subSlogan: ["노출을 넘어 선택으로.", "클릭을 넘어 내원으로."],
    philosophy: "RESET THE STANDARD.",
  },

  /** 운영 도메인 (최종 확정 전 후보). 환경변수 NEXT_PUBLIC_SITE_URL 이 우선합니다. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.medireset.co.kr",

  company: {
    legalName: "(주)염원컴퍼니",
    ceo: "염혜단",
    businessNumber: "147-86-03066" as string | null,
    address: "서울 서초구 남부순환로 350길 11 8층" as string | null,
    phone: "02-6949-6859" as string | null, // 전화 상담 버튼 활성화
    email: "yumone300@gmail.com" as string | null,
    kakaoUrl: null as string | null, // 카카오톡 채널 URL — 등록 후 카카오 상담 활성화
    privacyOfficer: "홍지원" as string | null, // 개인정보 보호책임자
  },

  social: {
    blog: null as string | null, // 공식 블로그 — 비노출 결정 (공개 시 URL 입력)
    instagram: null as string | null, // 비노출 결정
    youtube: null as string | null,
  },

  ceo: {
    name: "염혜단",
    title: "CEO & Marketing Strategist",
    /** 실제 대표 사진 URL. 등록 전에는 사진 대신 타이포그래피 플레이스홀더가 표시됩니다. */
    photoUrl: "/images/ceo-yeom-hyedan.webp" as string | null,
  },

  /** 개인정보 보유기간(일). 경과한 상담 데이터는 관리자 화면에서 일괄 파기할 수 있습니다. */
  leadRetentionDays: 365 * 3,

  /** AI 크롤러 접근 정책 — 운영자가 변경 가능 */
  crawlers: {
    allowAIBots: true,
    aiBots: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"],
  },

  /** llms.txt 실험 기능 (검색 노출을 보장하지 않습니다) */
  llmsTxt: { enabled: true },
} as const;

export type SiteConfig = typeof siteConfig;
