<div align="center">

<img src="../assets/logo.png" alt="Crowser Logo" width="128" />

# Crowser
### Una barra. Ogni sito. / Standardizza il Web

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

**[ 🎬 Guarda il video promo completo 1080p 60fps (con audio) ](../assets/Crowser_Promo.mp4)**

</div>

---

## 🛠️ Cos'è Crowser? (Concept e Prototipo v0.1)
**Crowser** nasce come **concept di un browser di nuova generazione** in cui i menu di navigazione dei siti web vengono integrati in un'unica barra standard sotto la barra degli indirizzi (con la favicon del sito a sinistra), offrendo più spazio ai contenuti.

> **🧪 Estensione sperimentale v0.1:** Questo repository è il **primo prototipo funzionante (v0.1)** realizzato come estensione per Chrome, Brave ed Edge (Manifest V3) per **testare, provare e far evolvere l'idea di Crowser** sui siti reali.

## ✨ Funzionalità
* **Barra menu unificata:** La navigazione di ogni sito è sempre nello stesso posto, con la vera **favicon** del sito a sinistra.
* **Nascondimento pulito stile AdBlock:** Nasconde visivamente gli header ridondanti senza rompere le app React/SPA, recuperando oltre 140px.
* **Adattatori dedicati + Rilevamento automatico:** Regole mirate per **Steam, DonanımHaber, YouTube, GitHub, Wikipedia, Amazon e Reddit**, più rilevamento euristico universale.
* **Ricerca integrata:** Si collega automaticamente al campo di ricerca del sito.
* **Isolamento Shadow DOM:** Nessun conflitto CSS con le pagine web.
* **13 lingue + supporto RTL:** Localizzazione completa in 13 lingue, incluso il layout RTL per l'arabo.
* **Controlli immediati:** Anteprima dell'intestazione originale (`👁`), temi Chiaro/Scuro, disattivazione per sito e scorciatoia `Alt + M`.

## 🚀 Installazione (Chrome / Brave / Edge)
1. Clona o scarica questo repository:
   ```bash
   git clone https://github.com/aytacesmebasi/crowser.git
   ```
2. Apri `chrome://extensions` (o `brave://extensions`).
3. Attiva la **Modalità sviluppatore** in alto a destra.
4. Clicca su **Carica estensione non pacchettizzata** e seleziona la cartella `crowser`.
5. Nascondi la barra dei preferiti con `Ctrl + Maiusc + B` per il look completo.

## ⌨️ Scorciatoie e controlli
* `Alt + M` — Attiva/disattiva all'istante la barra Crowser.
* `Ctrl + Maiusc + B` — Nascondi la barra dei preferiti del browser.
* `👁` **Anteprima** — Mostra temporaneamente l'intestazione originale del sito.
* **Icona Corvo (`🐦‍⬛`)** — Cambia tema, riscansiona i menu o disattiva sul dominio corrente.

## 📄 Licenza
Questo progetto è distribuito sotto [Licenza MIT](../LICENSE).
