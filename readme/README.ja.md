<div align="center">

<img src="../assets/logo.png" alt="Crowser Logo" width="128" />

# Crowser
### ひとつのバーで、すべてのサイトを。 / Webナビゲーションを統一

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

**[ 🎬 1080p 60fps プロモーション動画を再生（音声付き） ](../assets/Crowser_Promo.mp4)**

</div>

---

## 🛠️ Crowser とは？（構想と v0.1 プロトタイプ）
**Crowser** は、あらゆるWebサイトのメニューをブラウザのアドレスバー直下の統一バー（左端にファビコン付き）へと標準化し、ページにより広い表示領域をもたらす**次世代ブラウザの構想（アイデア）**から生まれました。

> **🧪 実験版 v0.1 拡張機能：** 本リポジトリは、Crowser のアイデアを実際のWebサイト上で**テスト・検証・発展させるために開発された最初のプロトタイプ（v0.1）**（Chrome / Brave / Edge · Manifest V3 対応拡張機能）です。

## ✨ 主な機能
* **統一サイトメニューバー：** どのサイトでも同じ位置にナビゲーションを表示し、左端に **ファビコン** を配置。
* **AdBlock風の安全なヘッダー非表示：** DOMを削除せず視覚的に非表示にするため、React/SPAサイトを壊さず140px以上の縦幅を確保。
* **専用アダプター + 自動検出：** **Steam、DonanımHaber、YouTube、GitHub、Wikipedia、Amazon、Reddit** 専用ルールに加え、あらゆるサイト向けの自動検出を搭載。
* **サイト内検索の統合：** サイト固有の検索機能をバー右側からそのまま利用可能。
* **Shadow DOM 分離：** CSS干渉ゼロで安定した表示を実現。
* **13言語 + RTL対応：** アラビア語のRTL表示を含む13言語に対応。
* **ワンクリック制御：** 元のヘッダー一時表示（`👁`）、ダーク/ライト切替、サイト別無効化、`Alt + M` ショートカット。

## 🚀 インストール方法 (Chrome / Brave / Edge)
1. リポジトリをクローンまたはダウンロード：
   ```bash
   git clone https://github.com/aytacesmebasi/crowser.git
   ```
2. `chrome://extensions`（Braveは `brave://extensions`）を開きます。
3. 右上の **デベロッパー モード** をオンにします。
4. **パッケージ化されていない拡張機能を読み込む** をクリックし、`crowser` フォルダを選択します。
5. `Ctrl + Shift + B` でブックマークバーを非表示にすると最適な見た目になります。

## ⌨️ ショートカットと操作
* `Alt + M` — Crowserバーを即座にオン/オフ。
* `Ctrl + Shift + B` — ブックマークバーを非表示。
* `👁` **プレビュー** — 元のサイトヘッダーを一時的に表示。
* **カラスアイコン (`🐦‍⬛`)** — テーマ変更、再スキャン、このサイトでの無効化。

## 📄 ライセンス
本プロジェクトは [MIT ライセンス](../LICENSE) の下で公開されています。
