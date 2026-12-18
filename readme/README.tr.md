<div align="center">

<img src="../assets/logo.png" alt="Crowser Logo" width="128" />

# Crowser
### Tek Çubuk. Her Site. / Web Navigasyonunu Standartlaştır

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

**[ 🎬 Tam 1080p 60fps Tanıtım Videosunu İzle (Sesli) ](../assets/Crowser_Promo.mp4)**

</div>

---

## 🛠️ Crowser Nedir? (Fikir & v0.1 Prototipi)
**Crowser**, aslında **yeni nesil bir tarayıcı fikri** olarak doğdu: Web sitelerinin üstte, solda veya sağda dağınık duran menülerinin doğrudan tarayıcının kendi arayüzüne — adres çubuğunun hemen altındaki tek standart bir çubuğa (en solda sitenin faviconu ile birlikte) — entegre edildiği, hem menü standardı sunan hem de sitelere daha fazla tasarım alanı bırakan bir tarayıcı konsepti.

> **🧪 Deneysel v0.1 Eklenti:** Bu proje, Crowser tarayıcı fikrini gerçek siteler üzerinde **denemek, geliştirmek ve toplulukla birlikte test etmek** için hazırlanmış **0.1 sürümlü ilk çalışan eklenti prototipidir** (Chrome / Brave / Edge · Manifest V3). Sitelerin menülerini otomatik tespit edip tek bir standart çubuğa taşır ve sayfa içindeki kalabalık üst menüleri AdBlock tarzı güvenli yöntemle gizler.

## ✨ Özellikler
* **Birleşik Site Menü Çubuğu:** Hangi siteyi açarsanız açın menüler her zaman aynı yerde, adres çubuğunun hemen altında ve en solda sitenin gerçek **faviconu** ile birlikte belirir.
* **AdBlock Tarzı Güvenli Başlık Gizleme:** Orijinal menüleri DOM'dan silmeden görsel olarak gizler; React/SPA siteleri bozmadan 140px+ dikey ekran alanı kazandırır.
* **Özel Adaptörler + Otomatik Genel Tespit:** **DonanımHaber, Steam, YouTube, GitHub, Wikipedia, Amazon ve Reddit** için özel reçeteler; diğer tüm siteler için akıllı `<header>` / `<nav>` tespit motoru.
* **Entegre Site İçi Arama:** Sitenin kendi arama kutusunu otomatik algılar ve Crowser çubuğunun sağından doğrudan arama yapmanızı sağlar.
* **Shadow DOM İzolasyonu:** Sitenin CSS'i çubuğu, çubuğun CSS'i siteyi asla bozmaz.
* **13 Dil + RTL Desteği:** Arapça için sağdan sola (RTL) düzen dahil 13 dilde tam arayüz ve tarayıcı dilini otomatik algılama.
* **Anında Kontrol:** Tek tıkla orijinal menüye göz atma (`👁`), Koyu/Açık tema, site bazlı devre dışı bırakma ve `Alt + M` kısayolu.

## 🚀 Kurulum (Brave / Chrome / Edge)
1. Bu depoyu indirin veya klonlayın:
   ```bash
   git clone https://github.com/aytacesmebasi/crowser.git
   ```
2. Tarayıcınızda `brave://extensions` (Chrome için `chrome://extensions`, Edge için `edge://extensions`) adresini açın.
3. Sağ üstteki **Geliştirici modu (Developer mode)** seçeneğini aktif edin.
4. **Paketlenmemiş öğe yükle (Load unpacked)** butonuna tıklayıp `crowser` klasörünü seçin.
5. Herhangi bir siteyi açın ve tam Crowser görünümü için `Ctrl + Shift + B` ile tarayıcı yer imleri çubuğunu gizleyin.

## ⌨️ Kısayollar ve Kontroller
* `Alt + M` — Crowser çubuğunu anında açar/kapatır (orijinal menüyü geri getirir).
* `Ctrl + Shift + B` — Yer imleri çubuğunu gizleyerek en sade görünümü sağlar.
* `👁` **Göz Butonu** — Sitenin orijinal üst menüsünü tek tıkla geçici olarak gösterir.
* **Karga İkonu (`🐦‍⬛`)** — Koyu/Açık tema değiştirme, menüleri yeniden tarama veya o site için kapatma.

## 📄 Lisans
Bu proje [MIT Lisansı](../LICENSE) ile lisanslanmıştır.
