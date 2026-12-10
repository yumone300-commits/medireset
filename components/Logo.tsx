import { siteConfig } from "@/site.config";

/** 임시 SVG 워드마크 — 확정 로고 수령 시 이 컴포넌트와 /public/logo.svg 를 교체하세요. */
export default function Logo({ className = "h-[22px] w-auto", invert = false }: { className?: string; invert?: boolean }) {
  const { front, back, dot } = siteConfig.brand.wordmark;
  return (
    <svg viewBox="0 0 236 34" className={className} role="img" aria-label={`${siteConfig.brand.nameEn} ${siteConfig.brand.nameKo}`}>
      <text x="0" y="28" fontFamily="'Inter Variable', Inter, Arial, sans-serif" fontWeight="800" fontSize="33" letterSpacing="-1.2">
        <tspan fill={invert ? "#FFFFFF" : "#252525"}>{front}</tspan>
        <tspan fill="#E51C32">{back}</tspan>
        <tspan fill="#E51C32">{dot}</tspan>
      </text>
    </svg>
  );
}
