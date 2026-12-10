import Link from "next/link";
import Logo from "./Logo";
import { nav } from "@/lib/nav";
import type { Site } from "@/lib/site";

export default function Footer({ site }: { site: Site }) {
  const c = site.company;
  const info: [string, string | null][] = [
    ["운영사", c.legalName],
    ["대표", c.ceo],
    ["사업자등록번호", c.businessNumber],
    ["주소", c.address],
    ["대표전화", c.phone],
    ["이메일", c.email],
  ];
  const socials: [string, string | null][] = [["공식 블로그", site.social.blog], ["인스타그램", site.social.instagram], ["유튜브", site.social.youtube]];
  return (
    <footer className="bg-charcoal text-white/70 pb-20 md:pb-0">
      <div className="container-x py-16 md:py-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div>
            <Logo invert className="h-[26px] w-auto" />
            <p className="eyebrow mt-4 text-white/50">{site.brand.tagline}</p>
            <p className="mt-8 font-en text-[28px] font-bold leading-tight text-white md:text-[36px]">RESET THE<br />STANDARD<span className="text-red">.</span></p>
          </div>
          <nav aria-label="푸터 메뉴" className="grid grid-cols-2 gap-x-14 gap-y-3 sm:grid-cols-3">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="font-en text-[14px] font-semibold tracking-wide text-white/80 hover:text-white">{n.en}</Link>
            ))}
            <Link href="/diagnosis" className="font-en text-[14px] font-semibold tracking-wide text-white/80 hover:text-white">SELF CHECK</Link>
          </nav>
        </div>
        <div className="mt-14 border-t border-white/15 pt-8 text-[13px] leading-[1.9]">
          <p className="flex flex-wrap gap-x-5">
            {info.filter(([, v]) => v).map(([k, v]) => (
              <span key={k}><span className="text-white/40">{k}</span> {v}</span>
            ))}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="font-semibold text-white">개인정보처리방침</Link>
            <Link href="/terms" className="hover:text-white">이용약관</Link>
            {socials.filter(([, v]) => v).map(([k, v]) => (
              <a key={k} href={v!} target="_blank" rel="noopener noreferrer" className="hover:text-white">{k}</a>
            ))}
          </div>
          <p className="mt-6 text-white/40">메디리셋(MEDIRESET)은 {c.legalName}이 운영하는 병·의원 마케팅 서비스 브랜드이며 의료기관이 아닙니다.</p>
          <p className="mt-1 font-en text-white/40">© {new Date().getFullYear()} {site.brand.nameEn}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
