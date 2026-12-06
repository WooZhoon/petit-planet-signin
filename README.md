# 쁘띠플래닛 자동 출석 (비공식)

HoYoLAB 쁘띠플래닛 일일 출석체크 자동화 크롬 확장 (Manifest V3). 한국어/영어 지원.

**설치: [크롬 웹스토어](https://chromewebstore.google.com/detail/mgegegnojnckhieljbgkgefmbfjpnlin)**

- 1시간마다 출석 상태를 확인해 미출석이면 출석
- 브라우저의 HoYoLAB 로그인을 그대로 사용
- 배지: 없음=정상, ?=로그인 필요, !=실패/캡차 (캡차는 우회하지 않음)

## 개발·빌드

- 개발: `chrome://extensions` → 개발자 모드 → 이 폴더를 **압축해제된 확장 로드**
- 스토어 업로드용 zip: `powershell -File build.ps1` → `dist/`
- 스토어 제출 자료: [store/LISTING.md](store/LISTING.md), 개인정보처리방침: [PRIVACY.md](PRIVACY.md)

API 정리·작업 기록은 [NOTES.md](NOTES.md).

HoYoverse와 무관한 비공식 도구입니다.
