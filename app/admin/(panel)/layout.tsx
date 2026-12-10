import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { storeBackend } from "@/lib/store";
import { logoutAction } from "../actions";
import Logo from "@/components/Logo";

export const metadata: Metadata = { title: "관리자", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const menu = [["/admin", "상담 관리"], ["/admin/posts", "인사이트"], ["/admin/portfolio", "포트폴리오"], ["/admin/settings", "회사 정보·설정"]];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");
  return (
    <div className="min-h-screen bg-paper text-[14px]">
      <header className="sticky top-0 z-10 border-b border-line bg-white">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-6 px-5">
          <Link href="/admin"><Logo className="h-[18px] w-auto" /></Link>
          <nav className="flex flex-1 gap-1 overflow-x-auto">
            {menu.map(([h, l]) => <Link key={h} href={h} className="whitespace-nowrap px-3 py-2 font-semibold text-ink hover:text-red">{l}</Link>)}
          </nav>
          <span className={`hidden px-2 py-1 text-[12px] font-semibold sm:inline ${storeBackend === "supabase" ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"}`}>DB: {storeBackend === "supabase" ? "Supabase" : "로컬 JSON(개발용)"}</span>
          <Link href="/" target="_blank" className="hidden text-mute hover:text-charcoal sm:inline">사이트 보기</Link>
          <form action={logoutAction}><button className="text-mute hover:text-red">로그아웃</button></form>
        </div>
      </header>
      <div className="mx-auto max-w-[1400px] px-5 py-8">{children}</div>
    </div>
  );
}
