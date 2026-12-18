<div align="center">

<img src="../assets/logo.png" alt="Crowser Logo" width="128" />

# Crowser
### Una barra. Cada sitio. / Estandariza la Web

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

**[ 🎬 Ver video promocional completo 1080p 60fps (con audio) ](../assets/Crowser_Promo.mp4)**

</div>

---

## 🛠️ ¿Qué es Crowser? (Concepto y Prototipo v0.1)
**Crowser** nació como el **concepto de un navegador web de nueva generación** donde los menús de cada sitio se integran de forma estándar en una sola barra bajo la barra de direcciones (con el favicon del sitio a la izquierda), liberando espacio para el diseño y el contenido.

> **🧪 Extensión experimental v0.1:** Este repositorio es el **primer prototipo funcional (v0.1)** como extensión para Chrome, Brave y Edge (Manifest V3), creado para **probar, validar y desarrollar la idea de Crowser** en sitios reales.

## ✨ Características
* **Barra de menú unificada:** La navegación de cada web aparece siempre en el mismo lugar, con el **favicon** real del sitio a la izquierda.
* **Ocultación limpia estilo AdBlock:** Oculta visualmente encabezados repetitivos sin romper sitios React/SPA y recupera más de 140px verticales.
* **Adaptadores dedicados + Detección automática:** Reglas optimizadas para **Steam, DonanımHaber, YouTube, GitHub, Wikipedia, Amazon y Reddit**, además de detección inteligente para cualquier web.
* **Búsqueda integrada:** Busca directamente en el buscador nativo del sitio desde la barra Crowser.
* **Aislamiento Shadow DOM:** Cero conflictos visuales con el CSS del sitio.
* **13 idiomas + soporte RTL:** Traducción completa a 13 idiomas, incluido soporte RTL para árabe.
* **Control al instante:** Vista rápida del encabezado original (`👁`), temas Claro/Oscuro, desactivación por dominio y atajo `Alt + M`.

## 🚀 Instalación (Chrome / Brave / Edge)
1. Clona o descarga este repositorio:
   ```bash
   git clone https://github.com/aytacesmebasi/crowser.git
   ```
2. Abre `chrome://extensions` (o `brave://extensions`).
3. Activa el **Modo de desarrollador** en la esquina superior derecha.
4. Haz clic en **Cargar descomprimida** y selecciona la carpeta `crowser`.
5. Oculta la barra de marcadores con `Ctrl + Shift + B` para la experiencia completa.

## ⌨️ Atajos y controles
* `Alt + M` — Activar/desactivar la barra Crowser al instante.
* `Ctrl + Shift + B` — Ocultar la barra de marcadores del navegador.
* `👁` **Vista rápida** — Mostrar temporalmente el menú original del sitio.
* **Icono Cuervo (`🐦‍⬛`)** — Cambiar tema, re-escanear o desactivar en este sitio.

## 📄 Licencia
Este proyecto está bajo la [Licencia MIT](../LICENSE).
