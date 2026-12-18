<div align="center">

<img src="../assets/logo.png" alt="Crowser Logo" width="128" />

# Crowser
### Одна панель. Кожен сайт. / Єдиний стандарт навігації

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

**[ 🎬 Дивитись повне промо-відео 1080p 60fps (зі звуком) ](../assets/Crowser_Promo.mp4)**

</div>

---

## 🛠️ Що таке Crowser? (Ідея та прототип v0.1)
**Crowser** зародився як **концепція браузера нового покоління**, у якому меню навігації всіх вебсайтів вбудовані в єдину стандартну панель під адресним рядком (із фавіконом сайту зліва), звільняючи більше простору для контенту.

> **🧪 Експериментальне розширення v0.1:** Цей репозиторій є **першим робочим прототипом (v0.1)** у вигляді розширення для Chrome, Brave та Edge (Manifest V3), створеним для **тестування й розвитку ідеї Crowser** на реальних сайтах.

## ✨ Можливості
* **Єдина панель меню:** Навігація кожного сайту завжди на одному звичному місці зі справжнім **фавіконом** сайту зліва.
* **Чисте приховування шапок (як в AdBlock):** Візуально приховує зайві шапки без видалення з DOM, не ламаючи React/SPA та звільняючи 140px+ висоти.
* **Спеціальні адаптери + автовизначення:** Адаптери для **Steam, DonanımHaber, YouTube, GitHub, Wikipedia, Amazon і Reddit**, а також автоматичне визначення для будь-яких інших сайтів.
* **Інтегрований пошук:** Пошук по сайту прямо з панелі Crowser.
* **Ізоляція Shadow DOM:** Жодних конфліктів стилів із вебсторінками.
* **13 мов + підтримка RTL:** Повна локалізація 13 мовами, включно з RTL для арабської.
* **Швидке керування:** Тимчасовий перегляд оригіналу (`👁`), світла/темна теми, винятки для доменів і `Alt + M`.

## 🚀 Встановлення (Chrome / Brave / Edge)
1. Завантажте або клонуйте репозиторій:
   ```bash
   git clone https://github.com/aytacesmebasi/crowser.git
   ```
2. Відкрийте `chrome://extensions` (або `brave://extensions`).
3. Увімкніть **Режим розробника** у правому верхньому куті.
4. Натисніть **Завантажити розпаковане розширення** та виберіть папку `crowser`.
5. Сховайте панель закладок за допомогою `Ctrl + Shift + B` для найкращого вигляду.

## ⌨️ Клавіші та керування
* `Alt + M` — Миттєво увімкнути або вимкнути панель Crowser.
* `Ctrl + Shift + B` — Приховати панель закладок браузера.
* `👁` **Перегляд оригіналу** — Тимчасово показати оригінальну шапку сайту.
* **Іконка Ворона (`🐦‍⬛`)** — Змінити тему, пересканувати меню або вимкнути на поточному сайті.

## 📄 Ліцензія
Проєкт розповсюджується за [ліцензією MIT](../LICENSE).
