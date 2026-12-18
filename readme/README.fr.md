<div align="center">

<img src="../assets/logo.png" alt="Crowser Logo" width="128" />

# Crowser
### Une barre. Chaque site. / Standardisez le Web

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

**[ 🎬 Regarder la vidéo promo 1080p 60fps complète (avec son) ](../assets/Crowser_Promo.mp4)**

</div>

---

## 🛠️ Qu'est-ce que Crowser ? (Concept & Prototype v0.1)
**Crowser** est avant tout un **concept de navigateur nouvelle génération** dans lequel les menus de chaque site web sont nativement unifiés dans une barre standard juste sous la barre d'adresse (avec le favicon du site à gauche), offrant plus d'espace au contenu.

> **🧪 Extension expérimentale v0.1 :** Ce dépôt est le **premier prototype fonctionnel (v0.1)** sous forme d'extension Chrome / Brave / Edge (Manifest V3), conçu pour **tester, expérimenter et faire évoluer le concept Crowser** dès aujourd'hui sur de vrais sites.

## ✨ Fonctionnalités
* **Barre de menu unifiée :** La navigation de chaque site se trouve toujours au même endroit, avec le vrai **favicon** du site à gauche.
* **Masquage propre style AdBlock :** Masque visuellement les en-têtes redondants sans casser les applications React/SPA, libérant plus de 140px.
* **Adaptateurs dédiés + Détection auto :** Adaptateurs optimisés pour **Steam, DonanımHaber, YouTube, GitHub, Wikipedia, Amazon et Reddit**, plus détection heuristique universelle.
* **Recherche intégrée :** Se connecte automatiquement au moteur de recherche du site.
* **Isolation Shadow DOM :** Aucune interférence CSS avec les pages web.
* **13 langues + support RTL :** Interface traduite en 13 langues, dont l'arabe (RTL).
* **Contrôle instantané :** Aperçu de l'en-tête d'origine (`👁`), thèmes Clair/Sombre, liste blanche par site et raccourci `Alt + M`.

## 🚀 Installation (Chrome / Brave / Edge)
1. Clonez ou téléchargez le dépôt :
   ```bash
   git clone https://github.com/aytacesmebasi/crowser.git
   ```
2. Ouvrez `chrome://extensions` (ou `brave://extensions`).
3. Activez le **Mode développeur** en haut à droite.
4. Cliquez sur **Charger l'extension non empaquetée** et sélectionnez le dossier `crowser`.
5. Masquez la barre de favoris avec `Ctrl + Maj + B` pour une expérience Crowser optimale.

## ⌨️ Raccourcis et contrôles
* `Alt + M` — Afficher/masquer instantanément la barre Crowser.
* `Ctrl + Maj + B` — Masquer la barre de favoris du navigateur.
* `👁` **Aperçu** — Révéler temporairement l'en-tête d'origine en un clic.
* **Icône Corbeau (`🐦‍⬛`)** — Changer de thème, rescanner ou désactiver sur le site actuel.

## 📄 Licence
Ce projet est distribué sous [licence MIT](../LICENSE).
