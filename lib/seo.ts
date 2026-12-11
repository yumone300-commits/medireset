import type { Metadata } from "next";
import { siteConfig } from "@/site.config";

export const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: "메디리셋 MEDIRESET · 병원 마케팅 전문 회사" };

export const absUrl = (p = "/") => new URL(p, siteConfig.url).toString();

export function buildMetadata(opts: { title: string; absoluteTitle?: boolean; description: string; path: string; canonical?: string; type?: "website" | "article"; noindex?: boolean; image?: string; publishedTime?: string; modifiedTime?: string }): Metadata {
  const url = absUrl(opts.canonical || opts.path);
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: url, types: { "application/rss+xml": [{ url: "/rss.xml", title: "메디리셋 병원 마케팅 인사이트" }] } },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: `${siteConfig.brand.nameEn} ${siteConfig.brand.nameKo}`,
      locale: "ko_KR",
      type: opts.type || "website",
      images: [opts.image ? { url: opts.image, width: 1200, height: 630, alt: opts.title } : OG_IMAGE],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime, modifiedTime: opts.modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [opts.image || OG_IMAGE.url] },
    ...(opts.noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

const ORG_ID = absUrl("/#organization");
const WEB_ID = absUrl("/#website");

export function organizationLd(site: { company: { phone: string | null; email: string | null; address: string | null }; social: Record<string, string | null> }) {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.brand.nameEn,
    alternateName: siteConfig.brand.nameKo,
    url: siteConfig.url,
    logo: { "@type": "ImageObject", url: absUrl("/logo.png"), width: 600, height: 600 },
    image: absUrl("/og-image.png"),
    slogan: siteConfig.brand.slogan,
    description: "메디리셋(MEDIRESET)은 (주)염원컴퍼니가 운영하는 병·의원 전문 마케팅 및 브랜드 전략 컨설팅 서비스입니다.",
    areaServed: { "@type": "Country", name: "대한민국" },
    knowsAbout: ["병원 마케팅", "병원 브랜딩", "네이버 마케팅", "구글 마케팅", "SEO", "GEO", "AEO", "의료광고"],
    parentOrganization: { "@type": "Organization", name: siteConfig.company.legalName },
    founder: { "@type": "Person", name: siteConfig.company.ceo, jobTitle: "CEO" },
    ...(site.company.phone || site.company.email
      ? { contactPoint: { "@type": "ContactPoint", contactType: "sales", areaServed: "KR", availableLanguage: "ko", ...(site.company.phone ? { telephone: site.company.phone } : {}), ...(site.company.email ? { email: site.company.email } : {}) } }
      : {}),
    ...(site.company.address ? { address: { "@type": "PostalAddress", streetAddress: site.company.address, addressCountry: "KR" } } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteLd() {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": WEB_ID, url: siteConfig.url, name: `${siteConfig.brand.nameEn} ${siteConfig.brand.nameKo}`, inLanguage: "ko-KR", publisher: { "@id": ORG_ID } };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "홈", path: "/" }, ...items].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absUrl(it.path) })),
  };
}

export function serviceLd(opts: { name: string; description: string; path: string; serviceType: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url: absUrl(opts.path),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "대한민국" },
    audience: { "@type": "BusinessAudience", audienceType: "병·의원" },
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
}

export function articleLd(p: { title: string; description: string; slug: string; author: string; published_at: string | null; updated_at: string; cover?: string | null }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.description,
    mainEntityOfPage: absUrl(`/insight/${p.slug}`),
    image: absUrl(p.cover || "/og-image.png"),
    author: { "@type": "Person", name: p.author },
    publisher: { "@id": ORG_ID },
    datePublished: p.published_at || p.updated_at,
    dateModified: p.updated_at,
    inLanguage: "ko-KR",
  };
}
