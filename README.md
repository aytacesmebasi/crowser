<div align="center">

<img src="assets/logo.png" alt="Crowser Logo" width="128" />

# Crowser
### One Bar. Every Site. / Standardize the Web

[![English](https://img.shields.io/badge/Lang-English-blue)](README.md)
[![Türkçe](https://img.shields.io/badge/Dil-T%C3%BCrk%C3%A7e-red)](readme/README.tr.md)
[![Deutsch](https://img.shields.io/badge/Sprache-Deutsch-yellow)](readme/README.de.md)
[![Français](https://img.shields.io/badge/Langue-Fran%C3%A7ais-blue)](readme/README.fr.md)
[![Español](https://img.shields.io/badge/Idioma-Espa%C3%B1ol-orange)](readme/README.es.md)
[![Русский](https://img.shields.io/badge/%D0%AF%D0%B7%D1%8B%D0%BA-%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9-lightgrey)](readme/README.ru.md)
[![简体中文](https://img.shields.io/badge/%E8%AF%AD%E8%A8%80-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-red)](readme/README.zh.md)
[![繁體中文](https://img.shields.io/badge/%E8%AA%9E%E8%A8%80-%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87-red)](readme/README.zh-tw.md)
[![日本語](https://img.shields.io/badge/%E8%A8%80%E8%AA%9E-%E6%97%A5%E6%9C%AC%E8%AA%9E-red)](readme/README.ja.md)
[![한국어](https://img.shields.io/badge/%EC%96%B8%EC%96%B4-%ED%95%9C%EA%B5%AD%EC%96%B4-blue)](readme/README.ko.md)
[![Italiano](https://img.shields.io/badge/Lingua-Italiano-green)](readme/README.it.md)
[![Українська](https://img.shields.io/badge/%D0%9C%D0%BE%D0%B2%D0%B0-%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%B0-yellow)](readme/README.uk.md)
[![العربية](https://img.shields.io/badge/%D9%84%D8%BA%D8%A9-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9-green)](readme/README.ar.md)

<br />

<a href="assets/Crowser_Promo.mp4">
  <img src="assets/crowser-demo.gif" alt="Crowser Promo Demo" width="760" />
</a>

<br />

**[ 🎬 Watch Full 1080p 60fps Promo Video (with Audio) ](assets/Crowser_Promo.mp4)**

</div>

---

## 🛠️ What is Crowser? (Concept & v0.1 Prototype)
**Crowser** started as a **concept for a next-generation web browser** — a browser where website navigation is no longer scattered across every page, but natively standardized into one sleek bar right beneath the address bar (with the site's favicon anchored on the far left), freeing up more design and content space for websites.

> **🧪 Experimental v0.1 Extension:** This repository is the **first working prototype (v0.1)** built as a Chrome / Brave / Edge (Manifest V3) extension to **test, experience, and evolve the Crowser concept** on real websites today. It automatically detects site navigation menus, elevates them into a unified bar beneath your address bar, and cleanly hides cluttered in-page headers so anyone can try the idea right now and help shape its future.

## ✨ Features
* **Unified Site Menu Bar:** Every website's navigation lives in the exact same predictable bar right below your address bar, with the site's real **favicon** anchored at the start.
* **AdBlock-Style Clean Header Hiding:** Visually hides redundant in-page headers without removing them from the DOM, keeping React/SPA apps intact while reclaiming up to 140px+ of vertical space.
* **Curated Adapters + Universal Auto-Detection:** Built-in precision adapters for **Steam, DonanımHaber, YouTube, GitHub, Wikipedia, Amazon, and Reddit**, plus a smart `<header>` / `<nav>` heuristic engine that works on virtually any website.
* **Integrated Site Search:** Automatically binds to the site's native search input right inside the Crowser bar.
* **Shadow DOM Isolation:** Completely isolated styling so websites never break the bar and the bar never breaks website layouts.
* **13 Languages + RTL Support:** Full localization in 13 languages including automatic browser language detection and Right-to-Left (RTL) layout for Arabic.
* **Instant Controls:** One-click Original Header Peek (`👁`), Dark/Light themes, per-site whitelist, and instant toggle via `Alt + M`.

## 🚀 Installation (Chrome / Brave / Edge)
1. Download or clone this repository:
   ```bash
   git clone https://github.com/aytacesmebasi/crowser.git
   ```
2. Open `brave://extensions` (or `chrome://extensions` / `edge://extensions`) in your browser.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the downloaded `crowser` folder.
5. Open any site (e.g. Steam, GitHub, YouTube, Wikipedia, DonanımHaber) and press `Ctrl + Shift + B` to hide the bookmarks bar for the full native Crowser experience.

## ⌨️ Shortcuts & Controls
* `Alt + M` — Instantly toggle Crowser bar on/off (restores original site header immediately).
* `Ctrl + Shift + B` — Hide browser bookmarks bar for the cleanest unified look.
* `👁` **Peek Button** — Temporarily reveal the site's original header with one click.
* **Crow Icon (`🐦‍⬛`)** — Switch Dark/Light theme, re-scan menus, or disable Crowser for the current domain.

## 📄 License
This project is licensed under the [MIT License](LICENSE).
