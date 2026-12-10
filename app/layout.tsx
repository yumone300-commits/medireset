import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { siteConfig } from "@/site.config";

/** Google Search Console 소유확인 코드 (https://www.medireset.co.kr 속성). 환경변수가 있으면 그 값이 우선합니다. */
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION || "lzWaunLcFr0RuLgVJJXX0uofTL4mitZnlMhRVbrEpio";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "메디리셋 MEDIRESET | 병원 마케팅 전문 회사", template: "%s | 메디리셋 MEDIRESET" },
  description: "병원 마케팅의 기준을 리셋하다. AI·데이터·브랜드 전략으로 병·의원의 마케팅 구조를 다시 설계하는 병원 전문 마케팅 파트너 메디리셋.",
  applicationName: "MEDIRESET",
  authors: [{ name: siteConfig.company.ceo }],
  publisher: siteConfig.company.legalName,
  formatDetection: { telephone: false },
  icons: { icon: "/favicon.svg" },
  verification: {
    ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
    ...(process.env.NAVER_SITE_VERIFICATION ? { other: { "naver-site-verification": process.env.NAVER_SITE_VERIFICATION } } : {}),
  },
};

export const viewport: Viewport = { themeColor: "#FFFFFF", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
