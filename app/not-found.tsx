import Link from "next/link";
import Logo from "@/components/Logo";
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col justify-center bg-paper px-6 md:px-16">
      <Link href="/" aria-label="메디리셋 홈" className="absolute left-6 top-8 md:left-16"><Logo /></Link>
      <p className="font-en text-[120px] font-extrabold leading-none tracking-[-0.06em] text-charcoal">404<span className="text-red">.</span></p>
      <h1 className="mt-6 text-[28px] font-bold">페이지를 찾을 수 없습니다.</h1>
      <p className="mt-3 text-mute">주소가 변경되었거나 아직 공개되지 않은 페이지입니다.</p>
      <div className="mt-10 flex gap-6 font-semibold"><Link href="/" className="text-red">홈으로 →</Link><Link href="/contact">상담 문의 →</Link></div>
    </main>
  );
}
