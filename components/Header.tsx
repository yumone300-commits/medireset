"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { nav } from "@/lib/nav";
import { track } from "@/lib/track";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-white/95 backdrop-blur border-b border-line" : "bg-transparent border-b border-transparent"}`}>
      <div className={`container-x flex items-center justify-between transition-all duration-300 ${scrolled ? "h-16" : "h-20 lg:h-24"}`}>
        <Link href="/" aria-label="메디리셋 홈" className="shrink-0"><Logo className={`w-auto transition-all ${scrolled ? "h-[20px]" : "h-[22px] lg:h-[25px]"}`} /></Link>
        <nav aria-label="주 메뉴" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {nav.map((n) => {
              const active = pathname === n.href || pathname.startsWith(n.href + "/");
              return (
                <li key={n.href}>
                  <Link href={n.href} className={`font-en text-[14px] font-semibold tracking-wide transition-colors hover:text-red ${active ? "text-red" : "text-charcoal"}`} title={n.ko}>{n.en}</Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/contact" onClick={() => track("cta_click", { location: "header" })} className="arrow-move hidden md:inline-flex h-11 items-center gap-2 bg-red px-5 text-[14px] font-semibold text-white hover:bg-red-dark transition-colors">
            마케팅 진단 신청 <ArrowRight className="size-4" aria-hidden />
          </Link>
          <button type="button" className="xl:hidden -mr-2 p-2 text-charcoal" aria-label={open ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
            {open ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </div>
      </div>
      <div id="mobile-menu" className={`xl:hidden fixed inset-x-0 bottom-0 bg-white transition-[opacity,visibility] duration-300 ${scrolled ? "top-16" : "top-20"} ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <nav aria-label="모바일 메뉴" className="container-x h-full overflow-y-auto pb-32 pt-6">
          <ul>
            {nav.map((n, i) => (
              <li key={n.href} className="border-b border-line" style={{ transition: "transform .4s", transform: open ? "none" : "translateY(12px)", transitionDelay: `${i * 30}ms` }}>
                <Link href={n.href} className="flex items-baseline justify-between py-5">
                  <span className="font-en text-[26px] font-bold tracking-tight text-charcoal">{n.en}</span>
                  <span className="text-[14px] text-mute">{n.ko}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/diagnosis" className="mt-8 block border border-charcoal py-4 text-center font-semibold text-charcoal">병원 마케팅 자가진단</Link>
        </nav>
      </div>
    </header>
  );
}
