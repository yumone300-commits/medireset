import { getSite } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "이용약관", description: "메디리셋 웹사이트 이용약관", path: "/terms" });

export default async function Terms() {
  const site = await getSite();
  return (
    <section className="pb-24 pt-36 md:pt-44">
      <div className="container-x max-w-[880px]! prose-mr">
        <h1 className="h-section mb-10">이용약관</h1>
        <h2>제1조 (목적)</h2>
        <p>본 약관은 {site.company.legalName}(이하 &quot;회사&quot;)가 운영하는 메디리셋(MEDIRESET) 웹사이트(이하 &quot;사이트&quot;)의 이용 조건 및 절차에 관한 사항을 규정합니다.</p>
        <h2>제2조 (사이트의 성격)</h2>
        <p>사이트는 병·의원을 대상으로 한 마케팅 및 브랜드 전략 컨설팅 서비스를 소개하고 상담 신청을 받기 위한 목적으로 운영됩니다. 회사는 의료기관이 아니며 사이트를 통해 의료 상담이나 진료를 제공하지 않습니다.</p>
        <h2>제3조 (콘텐츠의 이용)</h2>
        <p>사이트에 게시된 콘텐츠의 저작권은 회사에 있으며, 회사의 사전 동의 없이 복제, 배포, 상업적으로 이용할 수 없습니다.</p>
        <h2>제4조 (정보의 성격)</h2>
        <p>사이트의 인사이트, 자가진단 등 정보는 일반적인 참고 자료이며 특정 성과나 결과를 보장하지 않습니다. 자가진단 결과는 회사 자체 체크리스트에 따른 참고용 평가입니다.</p>
        <h2>제5조 (이용자의 의무)</h2>
        <p>이용자는 상담 신청 시 사실에 근거한 정보를 입력해야 하며, 타인의 정보나 환자의 개인정보를 입력해서는 안 됩니다.</p>
        <h2>제6조 (면책)</h2>
        <p>회사는 천재지변, 시스템 장애 등 불가항력으로 인한 서비스 중단에 대해 책임을 지지 않습니다.</p>
        <h2>제7조 (약관의 변경)</h2>
        <p>회사는 관련 법령을 위반하지 않는 범위에서 본 약관을 변경할 수 있으며, 변경 시 사이트를 통해 공지합니다.</p>
      </div>
    </section>
  );
}
