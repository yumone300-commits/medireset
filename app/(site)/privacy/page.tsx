import { getSite } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/site.config";

export const metadata = buildMetadata({ title: "개인정보처리방침", description: "메디리셋((주)염원컴퍼니) 개인정보처리방침", path: "/privacy" });

export default async function Privacy() {
  const site = await getSite();
  const c = site.company;
  const tbd = "운영 개시 전 기재 예정";
  const years = Math.round(siteConfig.leadRetentionDays / 365);
  return (
    <section className="pb-24 pt-36 md:pt-44">
      <div className="container-x max-w-[880px]! prose-mr">
        <h1 className="h-section mb-10">개인정보처리방침</h1>
        <p>{c.legalName}(이하 &quot;회사&quot;)는 메디리셋(MEDIRESET) 웹사이트를 운영하며, 「개인정보 보호법」 등 관련 법령을 준수하고 이용자의 개인정보를 보호하기 위해 다음과 같이 개인정보처리방침을 수립·공개합니다.</p>
        <h2>1. 수집하는 개인정보 항목 및 수집 방법</h2>
        <ul>
          <li>필수 항목: 병원명, 담당자명, 연락처</li>
          <li>선택 항목: 진료과목, 지역, 홈페이지 주소, 월 마케팅 예산 범위, 현재 마케팅 고민, 관심 서비스</li>
          <li>자동 수집 항목: 유입 경로(UTM 파라미터, 참조 페이지), 접속 기록 및 쿠키(분석 도구 사용 시)</li>
          <li>수집 방법: 웹사이트 상담 신청 양식</li>
        </ul>
        <p>회사는 환자의 개인정보 및 진료 정보를 수집하지 않습니다. 상담 신청 시 환자 정보를 입력하지 마시기 바랍니다. 마케팅 자가진단의 응답 내용은 저장되지 않습니다.</p>
        <h2>2. 개인정보의 이용 목적</h2>
        <ul><li>병원 마케팅 진단 및 상담 문의 응대</li><li>서비스 제안 및 계약 관련 연락</li><li>유입 경로 분석을 통한 서비스 개선(개인 식별 정보와 결합하지 않음)</li></ul>
        <h2>3. 개인정보의 보유 및 이용 기간</h2>
        <p>상담 신청 정보는 수집일로부터 {years}년간 보유하며, 보유 기간 경과 또는 이용자의 삭제 요청 시 지체 없이 파기합니다. 다만 관련 법령에 따라 보존할 필요가 있는 경우 해당 기간 동안 보관합니다.</p>
        <h2>4. 개인정보의 제3자 제공</h2>
        <p>회사는 이용자의 동의 없이 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 근거가 있는 경우는 예외로 합니다.</p>
        <h2>5. 개인정보 처리의 위탁</h2>
        <p>회사는 서비스 운영을 위해 데이터 저장(클라우드 데이터베이스), 웹사이트 호스팅, 알림 발송 업무를 외부 업체에 위탁할 수 있으며, 위탁 업체 및 위탁 업무 내용은 본 방침을 통해 공개합니다.</p>
        <h2>6. 개인정보의 파기 절차 및 방법</h2>
        <p>보유 기간이 경과한 개인정보는 전자적 파일 형태의 경우 복구할 수 없는 방법으로 영구 삭제합니다.</p>
        <h2>7. 이용자의 권리와 행사 방법</h2>
        <p>이용자는 언제든지 자신의 개인정보에 대한 열람, 정정, 삭제, 처리 정지를 요청할 수 있으며, 아래 연락처로 요청하시면 지체 없이 조치하겠습니다.</p>
        <h2>8. 개인정보의 안전성 확보 조치</h2>
        <ul><li>관리자 페이지 접근 인증 및 접근 권한 제한</li><li>전송 구간 암호화(HTTPS)</li><li>개인정보를 분석 도구 및 URL에 포함하지 않는 설계</li></ul>
        <h2>9. 쿠키 및 분석 도구</h2>
        <p>회사는 서비스 개선을 위해 Google Analytics 등 분석 도구를 사용할 수 있습니다. 이용자는 브라우저 설정을 통해 쿠키 저장을 거부할 수 있습니다.</p>
        <h2>10. 개인정보 보호책임자 및 문의처</h2>
        <ul>
          <li>회사명: {c.legalName} / 대표: {c.ceo}</li>
          <li>개인정보 보호책임자: {c.privacyOfficer || tbd}</li>
          <li>연락처: {c.phone || tbd} / 이메일: {c.email || tbd}</li>
          <li>주소: {c.address || tbd}</li>
        </ul>
        <h2>11. 고지 의무</h2>
        <p>본 방침의 내용 추가, 삭제 및 수정이 있을 경우 웹사이트를 통해 공지합니다.</p>
      </div>
    </section>
  );
}
