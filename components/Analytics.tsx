import Script from "next/script";

/** 환경변수에 ID가 있는 도구만 로드합니다. (미설정 시 '설정 대기' 상태) */
export default function Analytics() {
  const gtm = process.env.NEXT_PUBLIC_GTM_ID;
  const ga = process.env.NEXT_PUBLIC_GA4_ID;
  const naver = process.env.NEXT_PUBLIC_NAVER_WA_ID;
  return (
    <>
      {gtm && (
        <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}</Script>
      )}
      {!gtm && ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga}',{anonymize_ip:true});`}</Script>
        </>
      )}
      {naver && (
        <Script id="naver-wa" strategy="afterInteractive">{`(function(){var s=document.createElement('script');s.src='https://wcs.pstatic.net/wcslog.js';s.async=true;s.onload=function(){window.wcs_add=window.wcs_add||{};window.wcs_add['wa']='${naver}';if(window.wcs){window.wcs_do();}};document.head.appendChild(s);})();`}</Script>
      )}
    </>
  );
}
