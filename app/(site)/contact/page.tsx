import { Mail, MessageCircle, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import TrackLink from "@/components/TrackLink";
import { PageHero } from "@/components/sections";
import { getSite } from "@/lib/site";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "병원 마케팅 진단 신청 · 상담 문의",
  description: "우리 병원에 필요한 마케팅이 무엇인지, 현재 상황부터 함께 진단하겠습니다. 메디리셋 병원 마케팅 진단 및 상담을 신청하세요.",
  path: "/contact",
});

export default async function ContactPage() {
  const site = await getSite();
  const c = site.company;
  const channels = [
    c.phone && { icon: Phone, label: "전화 상담", value: c.phone, href: `tel:${c.phone.replace(/[^0-9+]/g, "")}`, event: "phone_click" },
    c.kakaoUrl && { icon: MessageCircle, label: "카카오톡 상담", value: "카카오톡 채널 열기", href: c.kakaoUrl, event: "kakao_click" },
    c.email && { icon: Mail, label: "이메일", value: c.email, href: `mailto:${c.email}`, event: "email_click" },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; href: string; event: string }[];

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "상담 문의", path: "/contact" }])} />
      <PageHero eyebrow="CONTACT" title={<>원장님,<br />이제 마케팅을 리셋하세요.</>} desc="우리 병원에 필요한 마케팅이 무엇인지, 현재 상황부터 함께 진단하겠습니다." crumbs={[{ name: "상담 문의", href: "/contact" }]} />
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1.4fr_0.6fr]">
          <ContactForm />
          <aside className="space-y-8">
            <div className="border-t-2 border-charcoal pt-6">
              <h2 className="text-[20px] font-bold">진행 순서</h2>
              <ol className="mt-4 space-y-3 text-[15px] text-ink">
                {["진단 신청 접수", "담당자 확인 후 연락", "병원 현황 확인 및 자료 요청", "진단 결과 및 개선 방향 안내"].map((t, i) => (
                  <li key={t} className="flex gap-3"><span className="font-en font-bold text-red">{String(i + 1).padStart(2, "0")}</span>{t}</li>
                ))}
              </ol>
            </div>
            {channels.length > 0 && (
              <div className="border-t-2 border-charcoal pt-6">
                <h2 className="text-[20px] font-bold">다른 상담 방법</h2>
                <ul className="mt-4 space-y-2">
                  {channels.map((ch) => (
                    <li key={ch.label}>
                      <TrackLink href={ch.href} event={ch.event} className="flex items-center gap-3 border border-line p-4 hover:border-charcoal">
                        <ch.icon className="size-5 text-red" aria-hidden />
                        <span><span className="block text-[13px] text-mute">{ch.label}</span><span className="font-semibold">{ch.value}</span></span>
                      </TrackLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <p className="text-[13px] leading-[1.7] text-mute">상담 신청 시 환자의 개인정보나 진료 기록은 입력하지 마세요. 메디리셋은 의료기관이 아니며 의료 상담을 제공하지 않습니다.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
