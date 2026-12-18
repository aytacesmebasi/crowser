<div dir="rtl">

<div align="center">

<img src="../assets/logo.png" alt="Crowser Logo" width="128" />

# Crowser
### شريط واحد. لكل موقع. / توحيد تصفح الويب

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

**[ 🎬 شاهد الفيديو الترويجي الكامل بدقة 1080p 60fps (مع الصوت) ](../assets/Crowser_Promo.mp4)**

</div>

---

## 🛠️ ما هو Crowser؟ (الفكرة والنموذج الأولي v0.1)
وُلدت **Crowser** كـ **فكرة لمتصفح ويب من الجيل القادم** يدمج قوائم التنقل الخاصة بجميع المواقع داخل شريط موحد قياسي أسفل شريط العناوين مباشرة (مع أيقونة الموقع Favicon في البداية)، مما يمنح المواقع مساحة تصميم أكبر والمستخدم تجربة موحدة.

> **🧪 إضافة تجريبية بإصدار v0.1:** هذا المستودع هو **النموذج الأولي العملي الأول (v0.1)** بصيغة إضافة لمتصفحات Chrome و Brave و Edge (Manifest V3)، صُمّم خصيصاً **لتجربة فكرة متصفح Crowser واختبارها وتطويرها** على المواقع الحقيقية اليوم.

## ✨ المميزات
* **شريط قوائم موحد:** قوائم كل موقع تظهر دائماً في نفس المكان أسفل شريط العناوين مع أيقونة **Favicon** الحقيقية للموقع.
* **إخفاء آمن بأسلوب AdBlock:** يخفي الرؤوس المكررة بصرياً دون حذفها من DOM، مما يحافظ على عمل مواقع React/SPA ويوفر أكثر من 140 بكسل.
* **محولات مخصصة + كشف تلقائي شامل:** محولات جاهزة لمواقع **Steam و DonanımHaber و YouTube و GitHub و Wikipedia و Amazon و Reddit** بالإضافة إلى محرك كشف ذكي لجميع المواقع الأخرى.
* **بحث مدمج داخل الموقع:** يرتبط تلقائياً بمربع البحث الأصلي للموقع.
* **عزل كامل عبر Shadow DOM:** لا تعارض أبداً بين تصميم الشريط وتصميم الموقع.
* **13 لغة + دعم كامل لـ RTL:** واجهة مترجمة بالكامل إلى 13 لغة مع دعم اتجاه من اليمين إلى اليسار (RTL) للغة العربية.
* **تحكم فوري:** معاينة القائمة الأصلية بنقرة واحدة (`👁`)، الوضع الداكن والفاتح، استثناء مواقع محددة، واختصار `Alt + M`.

## 🚀 التثبيت (Chrome / Brave / Edge)
1. قم بتنزيل أو استنساخ المستودع:
   ```bash
   git clone https://github.com/aytacesmebasi/crowser.git
   ```
2. افتح `chrome://extensions` (أو `brave://extensions`) في المتصفح.
3. فعّل **وضع المطور (Developer mode)** من الزاوية العلوية.
4. انقر على **تحميل إضافة غير مضغوطة (Load unpacked)** واختر مجلد `crowser`.
5. أخفِ شريط الإشارات عبر `Ctrl + Shift + B` للحصول على تجربة Crowser الكاملة.

## ⌨️ الاختصارات والتحكم
* `Alt + M` — إظهار أو إخفاء شريط Crowser فوراً واستعادة القائمة الأصلية.
* `Ctrl + Shift + B` — إخفاء شريط الإشارات في المتصفح.
* `👁` **زر المعاينة** — إظهار رأس الموقع الأصلي مؤقتاً بنقرة واحدة.
* **أيقونة الغراب (`🐦‍⬛`)** — تبديل المظهر الداكن/الفاتح، إعادة فحص القوائم، أو تعطيل الإضافة للموقع الحالي.

## 📄 الرخصة
هذا المشروع مرخص بموجب [رخصة MIT](../LICENSE).

</div>
