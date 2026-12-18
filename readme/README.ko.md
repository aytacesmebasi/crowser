<div align="center">

<img src="../assets/logo.png" alt="Crowser Logo" width="128" />

# Crowser
### 하나의 바, 모든 사이트. / 웹 내비게이션의 표준화

[![English](https://img.shields.io/badge/Lang-English-blue)](../README.md)
[![Türkçe](https://img.shields.io/badge/Dil-T%C3%BCrk%C3%A7e-red)](README.tr.md)
[![Deutsch](https://img.shields.io/badge/Sprache-Deutsch-yellow)](README.de.md)
[![Français](https://img.shields.io/badge/Langue-Fran%C3%A7ais-blue)](README.fr.md)
[![Español](https://img.shields.io/badge/Idioma-Espa%C3%B1ol-orange)](README.es.md)
[![Русский](https://img.shields.io/badge/%D0%AF%D0%B7%D1%8B%D0%BA-%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9-lightgrey)](README.ru.md)
[![简体中文](https://img.shields.io/badge/%E8%AF%AD%E8%A8%80-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-red)](README.zh.md)
[![繁體中文](https://img.shields.io/badge/%E8%AA%9E%E8%A8%80-%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87-red)](README.zh-tw.md)
[![日本語](https://img.shields.io/badge/%E8%A8%80%E8%AA%9E-%E6%97%A5%E6%9C%AC%E8%AA%9E-red)](README.ja.md)
[![한국어](https://img.shields.io/badge/%EC%96%B8%EC%96%B4-%ED%95%9C%EA%B5%AD%EC%96%B4-blue)](README.ko.md)
[![Italiano](https://img.shields.io/badge/Lingua-Italiano-green)](README.it.md)
[![Українська](https://img.shields.io/badge/%D0%9C%D0%BE%D0%B2%D0%B0-%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%B0-yellow)](README.uk.md)
[![العربية](https://img.shields.io/badge/%D9%84%D8%BA%D8%A9-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9-green)](README.ar.md)

<br />

<a href="../assets/Crowser_Promo.mp4">
  <img src="../assets/crowser-demo.gif" alt="Crowser Promo Demo" width="760" />
</a>

<br />

**[ 🎬 1080p 60fps 공식 프로모션 영상 보기 (사운드 포함) ](../assets/Crowser_Promo.mp4)**

</div>

---

## 🛠️ Crowser란? (아이디어 & v0.1 프로토타입)
**Crowser**는 모든 웹사이트의 메뉴를 주소창 바로 아래 하나의 표준 바(왼쪽에 사이트 파비콘 표시)로 통합하여 일관된 탐색 경험과 더 넓은 화면 공간을 제공하는 **차세대 브라우저 아이디어(컨셉)**에서 시작되었습니다.

> **🧪 실험용 v0.1 확장 프로그램:** 이 저장소는 Crowser 브라우저 아이디어를 실제 웹사이트에서 **직접 체험하고 테스트하며 발전시키기 위해 만든 첫 번째 v0.1 프로토타입 확장 프로그램**(Chrome / Brave / Edge · Manifest V3)입니다.

## ✨ 주요 기능
* **통합 사이트 메뉴 바:** 어떤 사이트를 열든 주소창 바로 아래 동일한 위치에 **파비콘**과 메뉴가 표시됩니다.
* **AdBlock 방식의 안전한 헤더 숨김:** DOM을 삭제하지 않고 숨겨 React/SPA 사이트 오류 없이 140px+ 공간을 확보합니다.
* **전용 어댑터 + 범용 자동 감지:** **Steam, DonanımHaber, YouTube, GitHub, Wikipedia, Amazon, Reddit** 전용 어댑터와 모든 사이트용 자동 감지 엔진 탑재.
* **통합 사이트 검색:** 사이트의 기본 검색창을 Crowser 바 오른쪽에서 바로 사용할 수 있습니다.
* **Shadow DOM 격리:** 웹사이트 CSS와 충돌 없이 깔끔하게 렌더링됩니다.
* **13개 언어 + RTL 지원:** 아랍어 RTL을 포함한 13개 언어 완벽 지원 및 브라우저 언어 자동 감지.
* **즉시 제어:** 원본 헤더 미리보기(`👁`), 다크/라이트 테마, 사이트별 끄기 및 `Alt + M` 단축키.

## 🚀 설치 방법 (Chrome / Brave / Edge)
1. 저장소를 클론하거나 다운로드하세요:
   ```bash
   git clone https://github.com/aytacesmebasi/crowser.git
   ```
2. 브라우저에서 `chrome://extensions` (또는 `brave://extensions`)를 엽니다.
3. 우측 상단의 **개발자 모드**를 켭니다.
4. **압축해제된 확장 프로그램을 로드합니다**를 클릭하고 `crowser` 폴더를 선택합니다.
5. `Ctrl + Shift + B`로 북마크 바를 숨기면 완벽한 Crowser 화면을 경험할 수 있습니다.

## ⌨️ 단축키 및 제어
* `Alt + M` — Crowser 바 즉시 켜기/끄기.
* `Ctrl + Shift + B` — 북마크 바 숨기기.
* `👁` **미리보기** — 클릭 한 번으로 사이트 원본 헤더 임시 표시.
* **까마귀 아이콘 (`🐦‍⬛`)** — 테마 전환, 메뉴 재스캔, 현재 사이트 비활성화.

## 📄 라이선스
이 프로젝트는 [MIT 라이선스](../LICENSE)를 따릅니다.
