<div align="center">

<img src="../assets/logo.png" alt="Crowser Logo" width="128" />

# Crowser
### Одна панель. Любой сайт. / Единый стандарт навигации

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

**[ 🎬 Смотреть полное промо-видео 1080p 60fps (со звуком) ](../assets/Crowser_Promo.mp4)**

</div>

---

## 🛠️ Что такое Crowser? (Концепция и прототип v0.1)
**Crowser** — это **концепция браузера нового поколения**, в котором меню навигации всех веб-сайтов встроены в единую стандартную панель прямо под адресной строкой (с фавиконом сайта слева), освобождая пространство для самого контента.

> **🧪 Экспериментальное расширение v0.1:** Этот репозиторий представляет собой **первый рабочий прототип (v0.1)** в виде расширения для Chrome, Brave и Edge (Manifest V3), созданный для **тестирования и развития идеи Crowser** на реальных сайтах уже сегодня.

## ✨ Возможности
* **Единая панель меню:** Навигация каждого сайта всегда на одном привычном месте с настоящим **фавиконом** сайта слева.
* **Безопасное скрытие шапок (как в AdBlock):** Скрывает лишние шапки без удаления из DOM, не ломая SPA/React-сайты и освобождая 140px+ по вертикали.
* **Готовые адаптеры + автоопределение:** Настроенные рецепты для **Steam, DonanımHaber, YouTube, GitHub, Wikipedia, Amazon и Reddit**, а также эвристический поиск для любых других сайтов.
* **Встроенный поиск по сайту:** Подключается к поисковому полю сайта прямо из панели Crowser.
* **Изоляция Shadow DOM:** Стили сайтов не влияют на панель, а панель не ломает верстку сайтов.
* **13 языков + поддержка RTL:** Полная локализация на 13 языках, включая RTL для арабского.
* **Мгновенное управление:** Временный показ оригинала (`👁`), светлая/тёмная темы, исключения по доменам и `Alt + M`.

## 🚀 Установка (Chrome / Brave / Edge)
1. Скачайте или клонируйте репозиторий:
   ```bash
   git clone https://github.com/aytacesmebasi/crowser.git
   ```
2. Откройте `chrome://extensions` (или `brave://extensions`).
3. Включите **Режим разработчика** в правом верхнем углу.
4. Нажмите **Загрузить распакованное расширение** и выберите папку `crowser`.
5. Скройте панель закладок сочетанием `Ctrl + Shift + B` для максимального эффекта.

## ⌨️ Горячие клавиши и управление
* `Alt + M` — Мгновенно включить/выключить панель Crowser.
* `Ctrl + Shift + B` — Скрыть панель закладок браузера.
* `👁` **Просмотр оригинала** — Временно вернуть оригинальную шапку сайта одним кликом.
* **Иконка Ворона (`🐦‍⬛`)** — Сменить тему, пересканировать меню или отключить для текущего сайта.

## 📄 Лицензия
Проект распространяется по [лицензии MIT](../LICENSE).
