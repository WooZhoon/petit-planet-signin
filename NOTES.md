# 쁘띠플래닛 자동 출석 (크롬 확장, MV3)

## API (2026-12-05 브라우저에서 확인)
- Base: `https://sg-act-public-api.hoyolab.com/event/luna/hyg/os`, act_id `e202611201450041`
- 헤더 `x-rpc-signgame: hyg` 필수 (없으면 retcode -500001)
- `GET /info?lang&act_id` → is_sign, today, total_sign_day 등
- `GET /home?lang&act_id` → awards[] (name, cnt, icon)
- `POST /sign {act_id, lang}` → 이미 출석 시 -5003 확인
- Origin/Referer는 rules.json(DNR)로 act.hoyolab.com 설정

## 동작
- 설치·브라우저 시작 시 + 1시간마다 /info 확인 → 미출석이면 /sign
- 배지: 없음=정상, ?=로그인 필요, !=실패/캡차

## 미검증
- 실제 첫 출석 성공(retcode 0) 응답 — 12/5는 이미 출석 상태라 -5003만 확인
- 캡차(gt_result.is_risk) 응답 형태 — 뜨면 우회 안 하고 직접 하라고 표시
- 확장 service worker에서 쿠키 포함 요청 (Mimo 확장과 같은 방식이라 될 것으로 예상)
- act_id가 바뀌면(시즌 교체 등) background.js의 ACT_ID 수정 필요

## v1.1.0 (2026-12-06) — 크롬 웹스토어 공개 준비
- 배경: 스토어의 "hoyoverse checkin" 확장은 쁘띠플래닛 미지원 → 공개 가치 있음 (사용자 개발자 등록 완료)
- 다국어: `_locales` ko/en (default_locale en), API lang은 브라우저 언어로 매핑, 기록 trigger는 키(auto 등)로 저장
- 이름 "쁘띠플래닛 자동 출석 (비공식)" / "Petit Planet Auto Check-in (Unofficial)"
- 제출 자료: store/LISTING.md, store/promo-440x280.png, PRIVACY.md, build.ps1 → dist/
- 남은 것: 첫 출석 성공 확인 → 스크린샷 1280×800 → 개인정보처리방침 공개 URL → 업로드
- 2026-12-06 크롬 웹스토어 게시됨: https://chromewebstore.google.com/detail/mgegegnojnckhieljbgkgefmbfjpnlin (ID mgegegnojnckhieljbgkgefmbfjpnlin). 웹스토어 대시보드는 Claude in Chrome으로 조작 불가(확장 스크립트 차단) → 사용자가 직접 입력.
