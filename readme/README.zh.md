<div align="center">

<img src="../assets/logo.png" alt="Crowser Logo" width="128" />

# Crowser
### 一个导航栏，掌控所有网站 / 标准化网页导航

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

**[ 🎬 观看完整 1080p 60fps 宣传视频（带音效） ](../assets/Crowser_Promo.mp4)**

</div>

---

## 🛠️ 什么是 Crowser？（浏览器构想与 v0.1 原型）
**Crowser** 最初是一个**下一代浏览器构想**：将各个网站杂乱分散的导航菜单统一整合到浏览器地址栏正下方的标准菜单栏中（最左侧显示网站 Favicon），既提供一致的导航体验，又为网页留出更多展示空间。

> **🧪 实验性 v0.1 扩展：** 本仓库是用于**测试、验证和迭代 Crowser 构想的第一个可运行原型（v0.1）**，以 Chrome / Brave / Edge（Manifest V3）浏览器扩展的形式提供，让你现在就能在真实网站上亲身体验这一理念。

## ✨ 核心特性
* **统一网站菜单栏：** 所有网站的导航都固定在地址栏下方的同一位置，最左侧锚定网站 **Favicon**。
* **类 AdBlock 安全隐藏：** 在不破坏 React/SPA 网站 DOM 结构的前提下隐藏臃肿顶栏，释放 140px+ 纵向空间。
* **精选适配器 + 全局自动识别：** 内置 **Steam、DonanımHaber、YouTube、GitHub、Wikipedia、Amazon、Reddit** 专属适配器，同时支持任意网站的智能检测。
* **集成站内搜索：** 自动对接网站原生搜索框，在菜单栏右侧即可直接搜索。
* **Shadow DOM 隔离：** 样式完全隔离，绝不与原网站 CSS 冲突。
* **13 种语言 + RTL 支持：** 完整支持 13 种语言（含阿拉伯语 RTL 布局）及浏览器语言自动识别。
* **快捷控制：** 一键预览原顶栏（`👁`）、深色/浅色主题、单站点白名单以及 `Alt + M` 快捷键。

## 🚀 安装方法 (Chrome / Brave / Edge)
1. 下载或克隆本仓库：
   ```bash
   git clone https://github.com/aytacesmebasi/crowser.git
   ```
2. 在浏览器中打开 `chrome://extensions`（或 `brave://extensions`）。
3. 开启右上角的 **开发者模式**。
4. 点击 **加载已解压的扩展程序**，选择 `crowser` 文件夹。
5. 按 `Ctrl + Shift + B` 隐藏书签栏，即可体验完整的 Crowser 视觉效果。

## ⌨️ 快捷键与控制
* `Alt + M` — 随时开关 Crowser 菜单栏并恢复原网站导航。
* `Ctrl + Shift + B` — 隐藏浏览器书签栏。
* `👁` **预览按钮** — 一键临时显示网站原始顶部导航。
* **乌鸦图标 (`🐦‍⬛`)** — 切换深浅主题、重新扫描菜单或在当前域名禁用。

## 📄 许可证
本项目基于 [MIT 许可证](../LICENSE) 开源。
