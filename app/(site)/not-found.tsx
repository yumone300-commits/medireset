import ArrowLink from "@/components/ArrowLink";
export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-paper pt-24">
      <div className="container-x">
        <p className="font-en text-[120px] font-extrabold leading-none tracking-[-0.06em] text-charcoal">404<span className="text-red">.</span></p>
        <h1 className="mt-6 text-[28px] font-bold">페이지를 찾을 수 없습니다.</h1>
        <p className="mt-3 text-mute">주소가 변경되었거나 아직 공개되지 않은 페이지입니다.</p>
        <div className="mt-10 flex gap-3"><ArrowLink href="/">홈으로</ArrowLink><ArrowLink href="/contact" variant="outline">상담 문의</ArrowLink></div>
      </div>
    </section>
  );
}
