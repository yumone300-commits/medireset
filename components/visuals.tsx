/**
 * 메인 페이지 시각 요소 모음 — 아이콘 매핑, 히어로 예시 화면, 신뢰 지표 띠,
 * AI 검색 예시 화면, 월간 리포트 예시 대시보드.
 * 모든 화면은 "서비스 이해를 돕는 예시"이며 실제 고객사·수치를 담지 않습니다.
 */
import {
  Activity, Award, BadgeCheck, Bone, Bot, ChartColumn, ChartLine, ClipboardList, ClipboardPlus, Crown, Eye, FileText, Globe,
  Hospital, Leaf, Lightbulb, MapPin, MessageCircleQuestion, MonitorSmartphone, PenTool, RefreshCw, Rocket, ScanFace,
  ScanSearch, Search, ShieldCheck, Smile, Sparkles, Star, Stethoscope, Target, TrendingUp, Users, Wallet, Youtube, type LucideIcon,
} from "lucide-react";

/* ---------------- 아이콘 매핑 ---------------- */
export const problemIcons: Record<string, LucideIcon> = { "01": Hospital, "02": Wallet, "03": RefreshCw, "04": Target, "05": Bot, "06": Crown };
export const differenceIcons: Record<string, LucideIcon> = { STRATEGY: Target, DATA: ChartColumn, "AI SEARCH": Bot, BRANDING: Sparkles };
export const serviceIcons: Record<string, LucideIcon> = {
  diagnosis: ScanSearch, branding: PenTool, "naver-marketing": MapPin, "google-marketing": Globe, "ai-marketing": Bot,
  website: MonitorSmartphone, "social-marketing": Youtube, performance: ChartLine,
};
export const specialtyIcons: Record<string, LucideIcon> = {
  dermatology: Sparkles, "plastic-surgery": ScanFace, dental: Smile, orthopedics: Bone, ophthalmology: Eye,
  "internal-medicine": Stethoscope, "korean-medicine": Leaf, "health-screening": ClipboardPlus,
};
export const processIcons: Record<string, LucideIcon> = {
  DIAGNOSIS: ScanSearch, ANALYSIS: ChartColumn, STRATEGY: Lightbulb, EXECUTION: Rocket, MEASUREMENT: Activity, OPTIMIZATION: RefreshCw,
};
export const performanceIcons: Record<string, LucideIcon> = {
  SEARCH: Search, CONTENT: FileText, EFFICIENCY: Wallet, LEADS: Users, COMPETITION: Target, NEXT: TrendingUp,
};

export function IconTile({ icon: Icon, tone = "red", size = "md", className = "" }: { icon: LucideIcon; tone?: "red" | "dark" | "light" | "ghost"; size?: "sm" | "md" | "lg"; className?: string }) {
  const box = size === "lg" ? "size-16" : size === "sm" ? "size-10" : "size-12";
  const ico = size === "lg" ? "size-8" : size === "sm" ? "size-5" : "size-6";
  const toneCls = {
    red: "bg-red text-white",
    dark: "bg-charcoal text-white",
    light: "bg-red/10 text-red",
    ghost: "bg-white/10 text-white",
  }[tone];
  return (
    <span aria-hidden className={`inline-flex shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${box} ${toneCls} ${className}`}>
      <Icon className={ico} strokeWidth={1.8} />
    </span>
  );
}

/* ---------------- 히어로: 병원 마케팅 채널 예시 화면 ---------------- */
export function HeroVisual() {
  return (
    <figure className="relative w-full [container-type:inline-size]" aria-label="병원 홈페이지, 지도 플레이스, AI 검색 답변, 상담 문의 추이가 하나의 전략으로 연결되는 메디리셋 서비스 예시 화면">
      <div className="relative aspect-[640/560] w-full">
        {/* 배경 리셋 아크 */}
        <svg viewBox="0 0 640 560" className="absolute inset-0 h-full w-full" aria-hidden>
          <path className="reset-arc" d="M 548 330 A 236 236 0 1 1 470 112" fill="none" stroke="#E51C32" strokeWidth="22" strokeLinecap="butt" opacity=".9" />
          <polygon points="503,140 490,82 444,134" fill="#E51C32" className="fade-in" />
          <circle cx="320" cy="290" r="170" fill="none" stroke="#D9D9D9" strokeWidth="1.5" strokeDasharray="3 7" />
        </svg>

        {/* 1. 홈페이지 브라우저 */}
        <div className="hv-card absolute left-[3%] top-[6%] w-[52%] overflow-hidden rounded-[1.6cqw] border border-charcoal/10 bg-white shadow-[0_2cqw_5cqw_-1.5cqw_rgba(0,0,0,.25)]" style={{ ["--fd" as string]: "0s" }}>
          <div className="flex items-center gap-[1cqw] border-b border-line bg-paper px-[2cqw] py-[1.4cqw]">
            {[0, 1, 2].map((i) => <span key={i} className="size-[1.3cqw] rounded-full bg-charcoal/20" />)}
            <span className="ml-[1.5cqw] flex-1 truncate rounded-full bg-white px-[1.8cqw] py-[0.5cqw] text-[1.6cqw] text-mute">우리병원 홈페이지</span>
          </div>
          <div className="p-[2.6cqw]">
            <div className="flex items-center justify-between">
              <span className="font-en text-[2cqw] font-extrabold text-charcoal">CLINIC<span className="text-red">.</span></span>
              <span className="flex gap-[1.2cqw]">{[0, 1, 2].map((i) => <span key={i} className="h-[0.8cqw] w-[4cqw] rounded-full bg-line" />)}</span>
            </div>
            <div className="mt-[2.4cqw] rounded-[1cqw] bg-gradient-to-br from-charcoal to-[#3b3b3b] p-[2.6cqw]">
              <p className="text-[2.5cqw] font-bold leading-[1.35] text-white">무릎 통증,<br />원인부터 정확하게</p>
              <span className="mt-[1.8cqw] inline-block rounded-full bg-red px-[2cqw] py-[0.8cqw] text-[1.6cqw] font-semibold text-white">상담 예약</span>
            </div>
            <div className="mt-[2cqw] grid grid-cols-3 gap-[1.4cqw]">
              {["진료안내", "의료진", "오시는 길"].map((t) => (
                <span key={t} className="rounded-[0.8cqw] border border-line py-[1.2cqw] text-center text-[1.5cqw] font-semibold text-ink">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* 2. 지도·플레이스 카드 */}
        <div className="hv-card absolute right-[2%] top-[14%] w-[40%] overflow-hidden rounded-[1.6cqw] border border-charcoal/10 bg-white shadow-[0_2cqw_5cqw_-1.5cqw_rgba(0,0,0,.25)]" style={{ ["--fd" as string]: "-2s" }}>
          <svg viewBox="0 0 256 110" className="block w-full bg-[#EEF1EC]" aria-hidden>
            <path d="M0 70 L256 40" stroke="#fff" strokeWidth="10" />
            <path d="M90 0 L120 110" stroke="#fff" strokeWidth="8" />
            <path d="M190 0 L170 110" stroke="#fff" strokeWidth="5" />
            <rect x="20" y="10" width="50" height="35" rx="4" fill="#DDE4DA" />
            <rect x="135" y="62" width="70" height="40" rx="4" fill="#DDE4DA" />
            <g transform="translate(140 22)">
              <path d="M0 0c-9 0-16 7-16 16 0 12 16 28 16 28s16-16 16-28C16 7 9 0 0 0z" fill="#E51C32" />
              <circle cx="0" cy="16" r="6" fill="#fff" />
            </g>
          </svg>
          <div className="p-[2.4cqw]">
            <p className="text-[2.2cqw] font-bold text-charcoal">OO정형외과의원</p>
            <p className="mt-[0.6cqw] text-[1.5cqw] text-mute">정형외과 · 도수치료</p>
            <div className="mt-[1.2cqw] flex items-center gap-[0.4cqw] text-red">
              {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-[1.8cqw] fill-current" aria-hidden />)}
            </div>
            <div className="mt-[1.6cqw] flex flex-wrap gap-[0.8cqw]">
              {["진료 중", "주차 가능", "예약"].map((t, i) => (
                <span key={t} className={`rounded-full px-[1.4cqw] py-[0.5cqw] text-[1.4cqw] font-semibold ${i === 2 ? "bg-red text-white" : "bg-paper text-ink"}`}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* 3. AI 검색 대화 */}
        <div className="hv-card absolute bottom-[6%] left-[8%] w-[50%] rounded-[1.6cqw] border border-white/10 bg-charcoal p-[2.6cqw] text-white shadow-[0_2cqw_5cqw_-1.5cqw_rgba(0,0,0,.45)]" style={{ ["--fd" as string]: "-4s" }}>
          <p className="flex items-center gap-[1cqw] text-[1.5cqw] font-semibold tracking-wide text-white/50"><Bot className="size-[2cqw] text-red" aria-hidden /> AI SEARCH</p>
          <p className="mt-[1.6cqw] ml-auto w-fit max-w-[90%] rounded-[1.4cqw] rounded-br-[0.3cqw] bg-white/10 px-[2cqw] py-[1.2cqw] text-[1.75cqw] leading-[1.5]">계단 내려갈 때 무릎이 아파요.<br />근처 어느 병원에 가면 좋을까요?</p>
          <div className="mt-[1.6cqw] max-w-[95%] rounded-[1.4cqw] rounded-bl-[0.3cqw] bg-white px-[2cqw] py-[1.6cqw] text-charcoal">
            <div className="space-y-[0.9cqw]">
              <span className="block h-[1cqw] w-[92%] rounded-full bg-line" />
              <span className="block h-[1cqw] w-[78%] rounded-full bg-line" />
            </div>
            <div className="mt-[1.4cqw] flex flex-wrap gap-[0.8cqw]">
              {["홈페이지", "플레이스", "블로그"].map((t) => (
                <span key={t} className="rounded-full border border-red/40 px-[1.3cqw] py-[0.4cqw] text-[1.35cqw] font-semibold text-red">출처 · {t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* 4. 상담 문의 추이 */}
        <div className="hv-card absolute bottom-[10%] right-[3%] w-[36%] rounded-[1.6cqw] border border-charcoal/10 bg-white p-[2.4cqw] shadow-[0_2cqw_5cqw_-1.5cqw_rgba(0,0,0,.25)]" style={{ ["--fd" as string]: "-1s" }}>
          <p className="flex items-center justify-between text-[1.6cqw] font-bold text-charcoal">상담 문의 추이 <TrendingUp className="size-[2.2cqw] text-red" aria-hidden /></p>
          <svg viewBox="0 0 200 90" className="mt-[1.4cqw] w-full" aria-hidden>
            {[20, 45, 70].map((y) => <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="#EEE" strokeWidth="1" />)}
            <path d="M0 78 L33 70 L66 72 L100 55 L133 46 L166 30 L200 16 L200 90 L0 90Z" fill="#E51C32" opacity=".08" />
            <path className="hv-line" d="M0 78 L33 70 L66 72 L100 55 L133 46 L166 30 L200 16" fill="none" stroke="#E51C32" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="200" cy="16" r="5" fill="#E51C32" />
          </svg>
          <div className="mt-[1cqw] flex justify-between text-[1.3cqw] text-mute"><span>1월</span><span>3월</span><span>6월</span></div>
        </div>
      </div>
      <figcaption className="mt-2 text-right text-[12px] text-mute">※ 서비스 이해를 돕기 위한 예시 화면입니다.</figcaption>
    </figure>
  );
}

/* ---------------- 신뢰 지표 띠 ---------------- */
const trustItems: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Award, title: "마케팅 경력 20년", desc: "브랜드·마케팅 전략 실무" },
  { icon: Bot, title: "AEO·GEO 컨설팅", desc: "AI 검색 최적화 전략" },
  { icon: Stethoscope, title: "진료과목별 전략", desc: "피부과부터 검진센터까지" },
  { icon: ShieldCheck, title: "의료광고 기준 점검", desc: "게재 전 표현 사전 검토" },
];

export function TrustBar() {
  return (
    <ul className="container-x grid grid-cols-2 gap-x-4 gap-y-6 py-8 md:py-10 lg:grid-cols-4" aria-label="메디리셋의 전문성">
      {trustItems.map((t) => (
        <li key={t.title} className="flex items-center gap-3 md:gap-4">
          <IconTile icon={t.icon} tone="light" size="md" />
          <div>
            <p className="text-[15px] font-bold leading-tight text-charcoal md:text-[18px]">{t.title}</p>
            <p className="mt-1 text-[12px] text-mute md:text-[14px]">{t.desc}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ---------------- 진단 서비스 카드용 미니 그래픽 (레이더 차트) ---------------- */
export function DiagnosisMini() {
  const axes = ["플레이스", "블로그", "검색광고", "홈페이지", "AI 검색", "브랜딩"];
  const C = 110, R = 82;
  const pt = (i: number, r: number) => {
    const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    return [+(C + r * Math.cos(a)).toFixed(1), +(C + r * Math.sin(a)).toFixed(1)];
  };
  const poly = (vals: number[]) => vals.map((v, i) => pt(i, R * v).join(",")).join(" ");
  return (
    <svg viewBox="0 0 220 220" className="h-auto w-full" aria-hidden>
      {[1, 0.66, 0.33].map((s) => <polygon key={s} points={poly(axes.map(() => s))} fill="none" stroke="#D9D9D9" strokeWidth="1" />)}
      {axes.map((_, i) => { const [x, y] = pt(i, R); return <line key={i} x1={C} y1={C} x2={x} y2={y} stroke="#E5E5E5" />; })}
      <polygon points={poly([0.8, 0.45, 0.7, 0.35, 0.25, 0.55])} fill="#E51C32" fillOpacity=".15" stroke="#E51C32" strokeWidth="2" />
      {axes.map((a, i) => { const [x, y] = pt(i, R + 20); return <text key={a} x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="600" fill="#555">{a}</text>; })}
    </svg>
  );
}

/* ---------------- AI 검색 서비스 카드용 미니 그래픽 ---------------- */
export function AiMini() {
  return (
    <div aria-hidden className="space-y-3">
      <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-white/10 px-4 py-2.5 text-[13px] leading-[1.5] text-white/90">우리 동네 피부과, 어디가 좋아?</p>
      <div className="max-w-[92%] rounded-2xl rounded-bl-sm bg-white px-4 py-3">
        <p className="flex items-center gap-1.5 text-[11px] font-bold text-red"><Bot className="size-3.5" /> AI 답변</p>
        <span className="mt-2 block h-2 w-[90%] rounded-full bg-line" />
        <span className="mt-1.5 block h-2 w-[70%] rounded-full bg-line" />
        <p className="mt-2.5 flex items-center gap-1 text-[11px] font-semibold text-charcoal"><BadgeCheck className="size-3.5 text-red" /> 병원 정보가 정확하게 인용됩니다</p>
      </div>
    </div>
  );
}

/* ---------------- AI 섹션: 개념 예시 화면 ---------------- */
const aiSources: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Globe, title: "병원 홈페이지", desc: "진료 정보·의료진 소개" },
  { icon: MapPin, title: "지도·플레이스", desc: "위치·진료시간·연락처" },
  { icon: FileText, title: "정보성 콘텐츠", desc: "환자 질문에 답하는 글" },
  { icon: BadgeCheck, title: "일관된 병원 정보", desc: "병원명·진료과목 통일" },
];

export function AiConceptMock() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
      {/* 대화 화면 */}
      <div className="rounded-2xl border border-white/15 bg-[#1b1b1b] p-5 md:p-7">
        <div className="flex items-center gap-2 border-b border-white/10 pb-4">
          <span className="flex size-8 items-center justify-center rounded-full bg-red"><Bot className="size-4 text-white" aria-hidden /></span>
          <p className="text-[14px] font-semibold text-white/80">AI 검색 · 대화형 답변</p>
        </div>
        <div className="mt-5 flex justify-end">
          <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-red px-5 py-3.5 text-[15px] leading-[1.6] text-white md:text-[16px]">무릎이 계단 내려갈 때만 아픈데, 우리 동네에서 어떤 병원에 가 보면 좋을까?</p>
        </div>
        <div className="mt-4 flex gap-3">
          <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10"><MessageCircleQuestion className="size-4 text-white/70" aria-hidden /></span>
          <div className="w-full max-w-[88%] rounded-2xl rounded-tl-sm bg-white/[0.06] px-5 py-4">
            <span className="block h-2.5 w-[95%] rounded-full bg-white/15" />
            <span className="mt-2.5 block h-2.5 w-[80%] rounded-full bg-white/15" />
            <span className="mt-2.5 block h-2.5 w-[60%] rounded-full bg-white/15" />
            <div className="mt-4 flex flex-wrap gap-2">
              {["홈페이지", "플레이스", "블로그"].map((t) => <span key={t} className="rounded-full border border-white/20 px-3 py-1 text-[12px] text-white/70">출처 · {t}</span>)}
            </div>
          </div>
        </div>
      </div>
      {/* 참고 정보 */}
      <div>
        <p className="text-[14px] font-semibold text-white/60">AI가 답변을 만들 때 참고하는 정보 (예시)</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {aiSources.map((s) => (
            <li key={s.title} className="flex items-start gap-4 rounded-xl border border-white/12 bg-white/[0.04] p-5">
              <IconTile icon={s.icon} tone="red" size="sm" />
              <div>
                <p className="text-[16px] font-bold text-white">{s.title}</p>
                <p className="mt-1 text-[13px] text-white/55">{s.desc}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 flex items-start gap-2 text-[14px] leading-[1.7] text-white/65"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-red" aria-hidden />이 정보들이 채널마다 다르면 AI는 병원을 정확하게 설명하기 어렵습니다. 메디리셋은 이 정보를 하나로 정비합니다.</p>
      </div>
    </div>
  );
}

/* ---------------- 월간 리포트 예시 대시보드 ---------------- */
export function ReportDashboard({ items }: { items: { en: string; title: string; body: string }[] }) {
  const funnel = [
    { k: "검색 노출", w: 100 },
    { k: "홈페이지·플레이스 유입", w: 72 },
    { k: "상담 문의", w: 44 },
    { k: "내원", w: 28 },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,.25)]">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <p className="flex items-center gap-2 font-en text-[13px] font-bold tracking-[0.12em] text-charcoal"><ClipboardList className="size-4 text-red" aria-hidden /> MONTHLY REPORT</p>
        <span className="rounded-full bg-paper px-3 py-1 text-[12px] font-semibold text-mute">예시 화면 · 수치 미포함</span>
      </div>
      <div className="grid gap-px bg-line sm:grid-cols-2">
        {/* 추이 차트 */}
        <div className="bg-white p-6">
          <p className="text-[14px] font-bold text-charcoal">채널별 상담 문의 추이</p>
          <svg viewBox="0 0 260 120" className="mt-4 w-full" aria-hidden>
            {[25, 55, 85].map((y) => <line key={y} x1="0" x2="260" y1={y} y2={y} stroke="#EEE" />)}
            <path d="M0 100 L43 92 L86 88 L130 70 L173 62 L216 44 L260 30" fill="none" stroke="#E51C32" strokeWidth="3" strokeLinejoin="round" />
            <path d="M0 106 L43 104 L86 98 L130 94 L173 86 L216 80 L260 72" fill="none" stroke="#252525" strokeWidth="2" strokeDasharray="5 5" />
            <path d="M0 110 L43 110 L86 106 L130 104 L173 100 L216 96 L260 90" fill="none" stroke="#BDBDBD" strokeWidth="2" />
          </svg>
          <div className="mt-3 flex flex-wrap gap-4 text-[12px] text-mute">
            <span className="flex items-center gap-1.5"><span className="h-[3px] w-4 bg-red" />네이버</span>
            <span className="flex items-center gap-1.5"><span className="h-[2px] w-4 bg-charcoal" />구글</span>
            <span className="flex items-center gap-1.5"><span className="h-[2px] w-4 bg-[#BDBDBD]" />SNS</span>
          </div>
        </div>
        {/* 퍼널 */}
        <div className="bg-white p-6">
          <p className="text-[14px] font-bold text-charcoal">유입 → 상담 → 내원 흐름</p>
          <ul className="mt-4 space-y-2.5">
            {funnel.map((f, i) => (
              <li key={f.k}>
                <div className="h-8 rounded-md" style={{ width: `${f.w}%`, background: i === 3 ? "#E51C32" : `rgba(229,28,50,${0.15 + i * 0.18})` }} />
                <p className="mt-1 text-[12px] text-mute">{f.k}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* 보고서 항목 */}
      <ul className="grid border-t border-line sm:grid-cols-2">
        {items.map((p, i) => {
          const Icon = performanceIcons[p.en] || ChartColumn;
          return (
            <li key={p.en} className={`flex gap-4 border-line p-5 ${i % 2 === 0 ? "sm:border-r" : ""} ${i < items.length - 2 ? "border-b" : i === items.length - 2 ? "border-b sm:border-b-0" : ""}`}>
              <IconTile icon={Icon} tone="light" size="sm" />
              <div>
                <p className="text-[16px] font-bold text-charcoal">{p.title}</p>
                <p className="mt-1 text-[13px] leading-[1.65] text-mute">{p.body}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
