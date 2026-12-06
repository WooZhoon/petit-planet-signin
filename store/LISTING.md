# 크롬 웹스토어 제출 자료

대시보드: https://chrome.google.com/webstore/devconsole → 새 항목 → `dist/petit-planet-signin-v<버전>.zip` 업로드

## 스토어 등록정보

- 카테고리: 생산성(Productivity) 또는 도구(Tools)
- 언어: 영어(기본) + 한국어 — 이름·요약은 `_locales`에서 자동, 상세 설명은 언어별로 아래 붙여넣기
- 홍보 타일(작은, 440×280): `store/promo-440x280.png`
- 스크린샷(1280×800): `store/screenshot-1-ko-1280x800.png` (한국어 팝업, 12/6 촬영)

### 상세 설명 (English)

Automatically claims the HoYoLAB Petit Planet daily check-in reward.

• Checks your status every hour and checks in only if you haven't yet today
• Uses your existing HoYoLAB login in this browser — no account info to enter
• Toolbar badge: nothing = OK, ? = login needed, ! = failed / captcha required
• Popup shows today's result, reward name and a short history; "Check in now" button for manual runs
• If HoYoLAB asks for a captcha, the extension does not bypass it — it tells you to check in manually

How to use: install, then log in to HoYoLAB (hoyolab.com) in the same browser. That's it.

Privacy: no data is collected or sent anywhere except the official HoYoLAB check-in API. Logs stay on your device.

This is an unofficial fan-made tool, not affiliated with or endorsed by HoYoverse.

### 상세 설명 (한국어)

HoYoLAB 쁘띠플래닛 일일 출석 보상을 자동으로 받아줍니다.

• 1시간마다 확인해서, 오늘 아직 출석하지 않았을 때만 출석합니다
• 이 브라우저의 HoYoLAB 로그인을 그대로 사용 — 계정 정보 입력 불필요
• 아이콘 배지: 없음 = 정상, ? = 로그인 필요, ! = 실패 / 캡차 필요
• 팝업에서 오늘 결과·받은 보상·최근 기록 확인, "지금 출석" 버튼으로 수동 실행
• 캡차가 뜨면 우회하지 않고 직접 출석하라고 알려줍니다

사용법: 설치 후 같은 브라우저에서 HoYoLAB(hoyolab.com)에 로그인하면 끝입니다.

개인정보: HoYoLAB 공식 출석 API 외에는 어디에도 데이터를 보내지 않으며, 기록은 기기에만 저장됩니다.

HoYoverse와 무관한 비공식 팬메이드 도구입니다.

## 개인정보 보호 탭

### 단일 용도 (Single purpose)
Automatically performs the daily check-in for the HoYoLAB Petit Planet event using the user's existing HoYoLAB login.

### 권한 사용 사유
- **alarms**: Runs the check-in status check once every hour so the daily check-in is not missed.
- **storage**: Saves a short local log of recent check-in results (time and message) to show in the popup.
- **declarativeNetRequest**: Sets the Origin/Referer headers on requests to the HoYoLAB check-in API to `https://act.hoyolab.com`, which the API requires. Applies only to `sg-act-public-api.hoyolab.com/event/luna/hyg/`.
- **호스트 권한 (`https://sg-act-public-api.hoyolab.com/*`)**: Calls the official HoYoLAB check-in API (status / reward list / check-in) with the user's existing login session.
- **원격 코드 사용**: 아니요 (No, I am not using remote code)

### 데이터 사용
- 수집하는 데이터 항목: **인증 정보(Authentication information)** 체크 — HoYoLAB 로그인 세션(쿠키)으로 API를 호출하므로. 나머지는 체크하지 않음.
  - 애매하면 심사 반려 피드백 보고 조정. 쿠키를 읽거나 전송하지 않고 브라우저가 붙여 보내는 것만 쓰므로 "수집 안 함"으로 볼 여지도 있음.
- 인증 3개 항목 모두 체크 (판매 안 함 / 무관한 용도 사용 안 함 / 신용 평가 등 사용 안 함)
- 개인정보처리방침 URL: https://github.com/WooZhoon/petit-planet-signin/blob/main/PRIVACY.md
