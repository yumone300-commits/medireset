import { getSite } from "@/lib/site";
import { storeBackend } from "@/lib/store";
import { siteConfig } from "@/site.config";
import { saveSettingsAction } from "../../actions";

const input = "mt-1 block w-full border border-line bg-white px-3 py-2 text-[15px]";

export default async function SettingsAdmin({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const sp = await searchParams;
  const site = await getSite();
  const c = site.company;
  const env = (k: string) => Boolean(process.env[k]);
  const integrations: [string, boolean, string][] = [
    ["데이터베이스 (Supabase)", storeBackend === "supabase", "SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY"],
    ["상담 알림 이메일 (Resend)", env("RESEND_API_KEY") && env("LEAD_NOTIFY_TO") && env("LEAD_NOTIFY_FROM"), "RESEND_API_KEY, LEAD_NOTIFY_TO, LEAD_NOTIFY_FROM"],
    ["Google Tag Manager", env("NEXT_PUBLIC_GTM_ID"), "NEXT_PUBLIC_GTM_ID"],
    ["GA4", env("NEXT_PUBLIC_GA4_ID"), "NEXT_PUBLIC_GA4_ID"],
    ["네이버 애널리틱스", env("NEXT_PUBLIC_NAVER_WA_ID"), "NEXT_PUBLIC_NAVER_WA_ID"],
    ["Google Search Console 인증", env("GOOGLE_SITE_VERIFICATION"), "GOOGLE_SITE_VERIFICATION"],
    ["네이버 서치어드바이저 인증", env("NAVER_SITE_VERIFICATION"), "NAVER_SITE_VERIFICATION"],
  ];
  const f = (name: string, label: string, value: string | null, type = "text", hint?: string) => (
    <label className="block font-semibold">{label}{hint && <span className="ml-2 font-normal text-mute">{hint}</span>}<input name={name} type={type} defaultValue={value || ""} className={input} /></label>
  );
  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
      <form action={saveSettingsAction} className="space-y-4">
        <h1 className="text-[24px] font-bold">회사 정보·상담 연락처</h1>
        <p className="text-mute">비워둔 항목은 사이트에 노출되지 않습니다. 전화·카카오·이메일은 입력 시 상담 버튼이 활성화됩니다.</p>
        {sp.saved && <p className="bg-white p-3">저장되었습니다. 공개 페이지는 최대 1분 이내 반영됩니다.</p>}
        <div className="grid gap-4 border border-line bg-white p-5 sm:grid-cols-2">
          {f("businessNumber", "사업자등록번호", c.businessNumber)}
          {f("privacyOfficer", "개인정보 보호책임자", c.privacyOfficer)}
          {f("phone", "대표전화", c.phone, "tel")}
          {f("email", "이메일", c.email, "email")}
          <div className="sm:col-span-2">{f("address", "사업장 주소", c.address)}</div>
          <div className="sm:col-span-2">{f("kakaoUrl", "카카오톡 채널 URL", c.kakaoUrl, "url", "https://pf.kakao.com/...")}</div>
          {f("blog", "공식 블로그 URL", site.social.blog, "url")}
          {f("instagram", "인스타그램 URL", site.social.instagram, "url")}
          {f("youtube", "유튜브 URL", site.social.youtube, "url")}
          {f("ceoPhotoUrl", "대표 프로필 사진 URL", site.ceo.photoUrl, "url", "실제 사진만 등록")}
        </div>
        <button className="h-11 bg-red px-8 font-semibold text-white">저장</button>
      </form>
      <aside className="space-y-4">
        <h2 className="text-[18px] font-bold">외부 서비스 연동 상태</h2>
        <ul className="divide-y divide-line border border-line bg-white">
          {integrations.map(([n, ok, k]) => (
            <li key={n} className="p-4">
              <p className="flex items-center justify-between font-semibold">{n}<span className={`px-2 py-0.5 text-[12px] ${ok ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"}`}>{ok ? "연동됨" : "설정 대기"}</span></p>
              <p className="mt-1 text-[12px] text-mute">환경변수: {k}</p>
            </li>
          ))}
        </ul>
        <div className="border border-line bg-white p-4 text-mute">
          <p>브랜드명·도메인·AI 크롤러 정책은 <code>site.config.ts</code>에서 변경합니다.</p>
          <p className="mt-1">현재 도메인: {siteConfig.url} · AI 크롤러: {siteConfig.crawlers.allowAIBots ? "허용" : "차단"} · llms.txt: {siteConfig.llmsTxt.enabled ? "사용" : "미사용"}</p>
          <p className="mt-1">상담 데이터 보유기간: {Math.round(siteConfig.leadRetentionDays / 365)}년</p>
        </div>
      </aside>
    </div>
  );
}
