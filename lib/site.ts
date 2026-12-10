import "server-only";
import { cache } from "react";
import { siteConfig } from "@/site.config";
import { getStoredSettings } from "./store";

/** 설정 파일 + 관리자 저장값을 병합한 공개용 사이트 정보 (관리자 값 우선) */
export const getSite = cache(async () => {
  const s = await getStoredSettings();
  const pick = <T,>(a: T | undefined | null, b: T | null) => (a !== undefined && a !== null && a !== "" ? a : b);
  return {
    ...siteConfig,
    company: {
      ...siteConfig.company,
      businessNumber: pick(s.businessNumber, siteConfig.company.businessNumber),
      address: pick(s.address, siteConfig.company.address),
      phone: pick(s.phone, siteConfig.company.phone),
      email: pick(s.email, siteConfig.company.email),
      kakaoUrl: pick(s.kakaoUrl, siteConfig.company.kakaoUrl),
      privacyOfficer: pick(s.privacyOfficer, siteConfig.company.privacyOfficer),
    },
    social: {
      blog: pick(s.blog, siteConfig.social.blog),
      instagram: pick(s.instagram, siteConfig.social.instagram),
      youtube: pick(s.youtube, siteConfig.social.youtube),
    },
    ceo: { ...siteConfig.ceo, photoUrl: pick(s.ceoPhotoUrl, siteConfig.ceo.photoUrl) },
  };
});

export type Site = Awaited<ReturnType<typeof getSite>>;
