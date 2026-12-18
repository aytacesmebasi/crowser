<div align="center">

<img src="../assets/logo.png" alt="Crowser Logo" width="128" />

# Crowser
### Eine Leiste. Jede Website. / Vereinheitlichte Web-Navigation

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

**[ 🎬 Vollständiges 1080p 60fps Promovideo ansehen (mit Ton) ](../assets/Crowser_Promo.mp4)**

</div>

---

## 🛠️ Was ist Crowser? (Konzept & v0.1-Prototyp)
**Crowser** ist ursprünglich die **Idee eines neuartigen Webbrowsers**, bei dem Website-Menüs direkt in eine einheitliche Browserleiste unter der Adressleiste (mit dem Favicon ganz links) integriert werden — für eine konsistente Bedienung und mehr Platz für Webinhalte.

> **🧪 Experimentelle v0.1-Erweiterung:** Dieses Repository ist der **erste funktionsfähige Prototyp (v0.1)** als Chrome-, Brave- und Edge-Erweiterung (Manifest V3), um die Crowser-Idee im Alltag zu testen und weiterzuentwickeln.

## ✨ Funktionen
* **Einheitliche Website-Menüleiste:** Die Navigation jeder Website erscheint immer an derselben Stelle unter der Adressleiste, inklusive Website-**Favicon** links.
* **Sauberes Header-Ausblenden (AdBlock-Stil):** Blendet doppelte Kopfzeilen aus, ohne den DOM zu zerstören — ideal für moderne SPAs und bis zu 140px+ mehr Platz.
* **Kuratierte Adapter + Auto-Erkennung:** Spezielle Regeln für **Steam, DonanımHaber, YouTube, GitHub, Wikipedia, Amazon und Reddit** sowie automatische `<header>`/`<nav>`-Erkennung für alle anderen Seiten.
* **Integrierte Seitensuche:** Verbindet sich automatisch mit dem Suchfeld der jeweiligen Website.
* **Shadow-DOM-Isolation:** Keine CSS-Konflikte zwischen Website und Menüleiste.
* **13 Sprachen + RTL-Unterstützung:** Vollständig lokalisiert in 13 Sprachen inklusive RTL für Arabisch.
* **Schnelle Steuerung:** Originalmenü-Vorschau (`👁`), Hell/Dunkel-Modus, Whitelist pro Domain und `Alt + M`.

## 🚀 Installation (Chrome / Brave / Edge)
1. Repository klonen oder herunterladen:
   ```bash
   git clone https://github.com/aytacesmebasi/crowser.git
   ```
2. Öffne `chrome://extensions` (oder `brave://extensions`).
3. Aktiviere oben rechts den **Entwicklermodus**.
4. Klicke auf **Entpackte Erweiterung laden** und wähle den `crowser`-Ordner aus.
5. Blende optional die Lesezeichenleiste mit `Strg + Umschalt + B` aus.

## ⌨️ Tastenkürzel & Steuerung
* `Alt + M` — Crowser-Leiste sofort ein- oder ausblenden.
* `Strg + Umschalt + B` — Lesezeichenleiste für die volle Crowser-Ansicht ausblenden.
* `👁` **Vorschau** — Original-Kopfzeile vorübergehend einblenden.
* **Krähen-Symbol (`🐦‍⬛`)** — Design wechseln, neu scannen oder für diese Domain deaktivieren.

## 📄 Lizenz
Dieses Projekt steht unter der [MIT-Lizenz](../LICENSE).
