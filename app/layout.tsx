import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { siteConfig } from "@/site.config";

/** Google Search Console 소유확인 코드 (https://www.medireset.co.kr 속성). 환경변수가 있으면 그 값이 우선합니다. */
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION || "lzWaunLcFr0RuLgVJJXX0uofTL4mitZnlMhRVbrEpio";
/** 네이버 서치어드바이저 소유확인 코드 (https://www.medireset.co.kr). HTML 파일(public/naver6e2c….html)과 함께 이중으로 확인합니다. */
const naverSiteVerification = process.env.NAVER_SITE_VERIFICATION || "82f2c9d4ee19f3f182436f61539c4cb406bb7497";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "메디리셋 MEDIRESET | 병원 마케팅 전문 회사", template: "%s | 메디리셋 MEDIRESET" },
  description: "병원 마케팅의 기준을 리셋하다. AI·데이터·브랜드 전략으로 병·의원의 마케팅 구조를 다시 설계하는 병원 전문 마케팅 파트너 메디리셋.",
  applicationName: "MEDIRESET",
  authors: [{ name: siteConfig.company.ceo }],
  publisher: siteConfig.company.legalName,
  formatDetection: { telephone: false },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/favicon.svg", type: "image/svg+xml" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  verification: {
    ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
    ...(naverSiteVerification ? { other: { "naver-site-verification": naverSiteVerification } } : {}),
  },
  openGraph: { siteName: "MEDIRESET 메디리셋", locale: "ko_KR", type: "website", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "메디리셋 MEDIRESET · 병원 마케팅 전문 회사" }] },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
  alternates: { types: { "application/rss+xml": [{ url: "/rss.xml", title: "메디리셋 병원 마케팅 인사이트" }] } },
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
