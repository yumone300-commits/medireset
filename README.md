# MEDIRESET 메디리셋 공식 홈페이지

병·의원 전문 마케팅 에이전시 **메디리셋(MEDIRESET)** 의 영업형 공식 홈페이지입니다.
운영: (주)염원컴퍼니 · 대표 염혜단

- Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · lucide-react
- 폰트 자체 호스팅: Pretendard Variable(한글) + Inter Variable(영문)
- 데이터: Supabase(운영) / 로컬 JSON(개발 — `data/db.json`)
- 배포: Vercel 권장

---

## 1. 빠르게 실행하기 (로컬)

```bash
npm install
cp .env.example .env.local      # ADMIN_PASSWORD, ADMIN_SESSION_SECRET 입력
npm run dev                     # http://localhost:3000
```

관리자: `http://localhost:3000/admin` (비밀번호 = `ADMIN_PASSWORD`)

> Supabase 환경변수를 비워두면 상담 데이터가 `data/db.json` 에 저장됩니다(개발 전용).
> Vercel 같은 서버리스 환경은 파일 저장이 유지되지 않으므로 **운영에서는 반드시 Supabase를 연결**하세요.

## 2. 브랜드·회사 정보 변경

| 무엇을 | 어디서 |
|---|---|
| 브랜드명, 슬로건, 도메인, AI 크롤러 정책, llms.txt, 개인정보 보유기간 | `site.config.ts` |
| 사업자번호, 주소, 전화, 이메일, 카카오, 블로그·SNS, 대표 사진 | 관리자 > 회사 정보·설정 (또는 `site.config.ts`) |
| 서비스 8종·진료과 8종·FAQ·자가진단 문항 | `lib/content.ts` |
| 로고 | `components/Logo.tsx`, `public/logo.svg`, `public/favicon.svg` |

미입력(null) 정보는 공개 화면에 표시되지 않습니다. 전화·카카오·이메일은 입력 시 상담 버튼이 자동 활성화됩니다.

## 3. Supabase 연결

1. supabase.com 에서 프로젝트 생성 (리전: Northeast Asia (Seoul) 권장)
2. SQL Editor 에서 `supabase/schema.sql` 실행
3. Project Settings > API 에서 URL, `service_role` 키를 복사해 환경변수에 입력
   - `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (서버 전용 — 절대 `NEXT_PUBLIC_` 으로 노출 금지)
4. 관리자 > 인사이트 > "초기 원고 8편 불러오기" 클릭 → 검토 후 '공개' 전환

## 4. Vercel 배포 (운영 배포는 대표 승인 후 진행)

1. GitHub 저장소에 업로드 → Vercel 에서 Import
2. Environment Variables 에 `.env.example` 항목 입력
3. Deploy → 미리보기 URL에서 검수
4. 도메인 연결: Vercel > Settings > Domains 에 `www.medireset.co.kr`(기본)과 `medireset.co.kr`(→ www 리디렉션)을 추가 후 DNS 설정
5. `NEXT_PUBLIC_SITE_URL` 을 실제 도메인으로 설정 후 재배포
6. Google Search Console / 네이버 서치어드바이저 에 `https://도메인/sitemap.xml` 제출

## 5. 분석 도구

환경변수만 넣으면 자동 로드됩니다(없으면 '설정 대기').
`NEXT_PUBLIC_GTM_ID` 또는 `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_NAVER_WA_ID`, `GOOGLE_SITE_VERIFICATION`, `NAVER_SITE_VERIFICATION`

전송 이벤트(개인정보 미포함): `cta_click`, `phone_click`, `kakao_click`, `email_click`, `selfcheck_complete`(점수), `generate_lead`(문의 유형·관심 서비스 개수)
UTM 파라미터는 첫 방문 시 세션에 저장되어 상담 신청과 함께 DB에만 기록됩니다.

## 6. 상담 알림

Resend(resend.com) 키와 수신/발신 주소를 넣으면 신규 상담 시 이메일 알림이 발송됩니다.
`LEAD_REQUIRE_NOTIFY=true` 로 설정하면 알림까지 성공해야 신청 완료 메시지가 표시됩니다.

## 7. 폴더 구조

```
app/(site)/          공개 페이지 (홈, 소개, 서비스, 진료과, AI, 프로세스, 진단, 인사이트, 문의, 약관)
app/admin/           관리자 (로그인, 상담 CRM, 인사이트, 포트폴리오, 설정) + server actions
app/api/leads        상담 신청 API (검증, 허니팟, 속도 제한, 저장, 알림)
app/sitemap.ts, robots.ts, llms.txt/   검색 최적화
components/          UI 컴포넌트 (sections.tsx = 재사용 섹션)
lib/                 콘텐츠, 저장소, 인증, SEO/JSON-LD, 추적
supabase/schema.sql  DB 스키마
tests/               Playwright QA 스크립트 (e2e, SEO·링크 점검, 스크린샷)
```

## 8. QA 스크립트

```bash
npm run build && ADMIN_PASSWORD=... ADMIN_SESSION_SECRET=... npm start
pip install playwright && playwright install chromium
BASE_URL=http://localhost:3000 ADMIN_PASSWORD=... npm run qa
```
