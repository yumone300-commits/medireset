"use client";
/**
 * 분석 이벤트 전송. 개인정보(이름, 연락처, 병원명 등)는 절대 넣지 않습니다.
 */
type Params = Record<string, string | number | boolean | undefined>;
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  if (typeof window.gtag === "function" && !process.env.NEXT_PUBLIC_GTM_ID) window.gtag("event", event, params);
}

const ATTR_KEY = "mr_attr";
export type Attribution = { utm: Record<string, string>; referrer: string | null; landing: string | null };
export function readAttribution(): Attribution {
  try {
    const raw = sessionStorage.getItem(ATTR_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { utm: {}, referrer: null, landing: null };
}
export function captureAttribution() {
  try {
    const url = new URL(window.location.href);
    const utm: Record<string, string> = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach((k) => {
      const v = url.searchParams.get(k);
      if (v) utm[k] = v.slice(0, 120);
    });
    const existing = sessionStorage.getItem(ATTR_KEY);
    if (existing && !Object.keys(utm).length) return; // first-touch 유지
    let ref: string | null = null;
    if (document.referrer) {
      const r = new URL(document.referrer);
      ref = r.host === url.host ? null : r.origin + r.pathname; // 쿼리 제거
    }
    sessionStorage.setItem(ATTR_KEY, JSON.stringify({ utm, referrer: ref, landing: url.pathname }));
  } catch {}
}
