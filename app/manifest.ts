import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "메디리셋 MEDIRESET",
    short_name: "메디리셋",
    description: "병원 마케팅 전문 회사 · 병원 AI 검색 마케팅",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#252525",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
