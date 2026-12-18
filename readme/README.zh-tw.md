<div align="center">

<img src="../assets/logo.png" alt="Crowser Logo" width="128" />

# Crowser
### 單一選單列，掌握所有網站 / 標準化網頁導覽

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

**[ 🎬 觀看完整 1080p 60fps 宣傳影片（含音效） ](../assets/Crowser_Promo.mp4)**

</div>

---

## 🛠️ 什麼是 Crowser？（瀏覽器構想與 v0.1 原型）
**Crowser** 最初是一個**次世代瀏覽器構想**：將各網站分散的導覽選單統一整合到網址列正下方的標準選單列（最左側顯示網站 Favicon），提供一致的導覽標準並為網頁釋放更多空間。

> **🧪 實驗性 v0.1 擴充功能：** 本專案是為了**測試、體驗並持續改進 Crowser 構想而打造的第一個原型（v0.1）**，以 Chrome / Brave / Edge（Manifest V3）擴充功能形式讓你立即在真實網站上試用。

## ✨ 主要特色
* **統一網站選單列：** 所有網站的導覽都固定在網址列下方的同一位置，最左側顯示網站 **Favicon**。
* **類 AdBlock 安全隱藏：** 不破壞 React/SPA 網站結構即可隱藏冗長頂欄，釋放 140px+ 垂直空間。
* **精選配接器 + 自動偵測：** 內建 **Steam、DonanımHaber、YouTube、GitHub、Wikipedia、Amazon、Reddit** 專屬規則，並支援任意網站自動辨識。
* **整合站內搜尋：** 自動串接網站原本的搜尋功能。
* **Shadow DOM 隔離：** 樣式完全隔離，不影響原網頁排版。
* **13 種語言 + RTL 支援：** 支援 13 種介面語言（含阿拉伯語 RTL）與自動語系偵測。
* **即時控制：** 一鍵檢視原頁首（`👁`）、深色/淺色主題、單一網站停用與 `Alt + M` 快捷鍵。

## 🚀 安裝步驟 (Chrome / Brave / Edge)
1. 下載或複製此專案：
   ```bash
   git clone https://github.com/aytacesmebasi/crowser.git
   ```
2. 開啟 `chrome://extensions`（或 `brave://extensions`）。
3. 開啟右上角的 **開發人員模式**。
4. 點擊 **載入未封裝項目** 並選擇 `crowser` 資料夾。
5. 按下 `Ctrl + Shift + B` 隱藏書籤列，即可享有完整 Crowser 體驗。

## ⌨️ 快捷鍵與控制
* `Alt + M` — 即時開關 Crowser 選單列。
* `Ctrl + Shift + B` — 隱藏瀏覽器書籤列。
* `👁` **預覽按鈕** — 一鍵暫時顯示網站原始頂部選單。
* **烏鴉圖示 (`🐦‍⬛`)** — 切換主題、重新掃描或停用目前網站。

## 📄 授權條款
本專案採用 [MIT 授權條款](../LICENSE)。
