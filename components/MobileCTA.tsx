"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { track } from "@/lib/track";

export default function MobileCTA({ phone }: { phone: string | null }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin") || pathname === "/contact") return null;
  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)]">
      {phone ? (
        <a href={`tel:${phone.replace(/[^0-9+]/g, "")}`} onClick={() => track("phone_click", { location: "mobile_bar" })} className="flex h-14 w-[34%] items-center justify-center gap-2 text-[15px] font-semibold text-charcoal">
          <Phone className="size-4" aria-hidden /> 전화 상담
        </a>
      ) : (
        <Link href="/diagnosis" className="flex h-14 w-[34%] items-center justify-center text-[15px] font-semibold text-charcoal">자가진단</Link>
      )}
      <Link href="/contact" onClick={() => track("cta_click", { location: "mobile_bar" })} className="flex h-14 flex-1 items-center justify-center bg-red text-[15px] font-semibold text-white">
        우리 병원 마케팅 진단 신청 →
      </Link>
    </div>
  );
}
