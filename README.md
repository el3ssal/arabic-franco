<p align="center"><img src="docs/icon.svg" alt="Arabic Franco icon" width="96" height="96"></p>

# العربي ↔ الفرانكو (Arabic ↔ Franco)

[English ↓](#arabic--franco-english) | العربية

[![CI](https://github.com/el3ssal/arabic-franco/actions/workflows/ci.yml/badge.svg)](https://github.com/el3ssal/arabic-franco/actions/workflows/ci.yml)
[![License: MIT OR Apache-2.0](https://img.shields.io/badge/license-MIT%20OR%20Apache--2.0-blue.svg)](#الترخيص--license)

أداة ويب صغيرة لتحويل النص بين **العربية** و**الفرانكو** (كتابة الكلام العربي بحروف لاتينية وأرقام زي `3` و`7` و`6`).
الموقع شغال بالكامل جوه المتصفح: مفيش سيرفر، مفيش قاعدة بيانات، ومفيش أي طلبات خارجية.

**[🌐 جرّبه دلوقتي: el3ssal.github.io/arabic-franco](https://el3ssal.github.io/arabic-franco/)**

![Screenshot of the live Arabic ↔ Franco converter — لقطة من محوّل العربي ↔ الفرانكو الحي](assets/screenshot.png)

## ✨ المميزات

- **تحويل فوري أثناء الكتابة** مع اكتشاف تلقائي للغة: عربي ← فرانكو أو فرانكو ← عربي.
- **قاموس جاهز** لأشهر الكلمات والجمل المصرية (`عايز` → `3ayez`، `ازيك` → `ezayak`، `ماشي` → `mashy` إلخ).
- **قواعد نطق** للحروف اللي مالهاش مقابل مباشر: `ع = 3`، `ح = 7`، `ط = 6`، `ص = 9`، `ش = sh / 4`، `غ = 3'`، `خ = 5`، `ق = 8`.
- أزرار **لصق / مسح / نسخ النتيجة** مع عدّاد للأحرف والكلمات.
- **وضع فاتح (افتراضي) وداكن** + تبديل بين الواجهة العربية والإنجليزية، والتفضيلات محفوظة في `localStorage`.
- **PWA** بتتركب وتشتغل من غير إنترنت بعد أول تحميل، وتصميم متجاوب للموبايل والكمبيوتر.
- صفحتا [عن الأداة](https://el3ssal.github.io/arabic-franco/about.html) و[الخصوصية](https://el3ssal.github.io/arabic-franco/privacy.html) بالعربي والإنجليزي.

## ▶️ التشغيل محلياً

```bash
python3 -m http.server 8000 --directory docs
# بعدين افتح http://localhost:8000
```

## 📁 الملفات

| الملف | الوصف |
|-------|-------|
| `docs/index.html` | المحوّل (HTML/CSS/JS مدمجين، صفر dependencies) |
| `docs/about.html` / `docs/privacy.html` | عن الأداة والخصوصية (عربي + إنجليزي) |
| `docs/franko.html` | تحويل للرابط القديم على الصفحة الرئيسية |
| `docs/manifest.webmanifest` + الأيقونات | إعدادات PWA |
| `docs/service-worker.js` | كاش التشغيل من غير إنترنت |
| `docs/og-image.png` | صورة مشاركة 1280×640 |
| `docs/robots.txt` / `docs/sitemap.xml` | فهرسة محركات البحث |
| `scripts/check_site.py` | فحص روابط/meta/أمان بيشتغل في CI |

## 🚀 النشر

GitHub Pages من الفرع `main` على مجلد `docs/` (`main:/docs`)، والرابط ثابت:
<https://el3ssal.github.io/arabic-franco/>

---

# Arabic ↔ Franco (English)

A small web tool that converts text between **Arabic script** and **Franco**
(Latin-script Arabic, typed with letters and numbers like `3`, `7`, `6`).
It runs entirely in your browser: no server, no database, no external requests.

**[🌐 Try it: el3ssal.github.io/arabic-franco](https://el3ssal.github.io/arabic-franco/)**

## ✨ Features

- **Instant conversion as you type** with automatic language detection, both directions.
- **Built-in dictionary** of common Egyptian words (`عايز` → `3ayez`, `ازيك` → `ezayak`).
- **Pronunciation rules** for letters with no direct equivalent: `ع = 3`, `ح = 7`, `ط = 6`, `ص = 9`, `ش = sh / 4`, `غ = 3'`, `خ = 5`, `ق = 8`.
- **Paste / clear / copy** buttons with character and word counters.
- **Light theme by default, dark toggle**, Arabic/English interface, preferences in `localStorage`.
- **Installable PWA**, works offline after first load, responsive on mobile and desktop.
- Bilingual [About](https://el3ssal.github.io/arabic-franco/about.html) and [Privacy](https://el3ssal.github.io/arabic-franco/privacy.html) pages.

## ▶️ Run locally

```bash
python3 -m http.server 8000 --directory docs
# then open http://localhost:8000
```

## 📁 Files

| File | Description |
|---|---|
| `docs/index.html` | The converter (inline HTML/CSS/JS, zero dependencies) |
| `docs/about.html` / `docs/privacy.html` | About and privacy (Arabic + English) |
| `docs/franko.html` | Redirect for the old link to the home page |
| `docs/manifest.webmanifest` + icons | PWA settings |
| `docs/service-worker.js` | Offline cache |
| `docs/og-image.png` | 1280×640 share image |
| `docs/robots.txt` / `docs/sitemap.xml` | Search-engine indexing |
| `scripts/check_site.py` | Link/meta/security check run in CI |

## 🚀 Deployment

GitHub Pages from branch `main`, folder `docs/` (`main:/docs`):
<https://el3ssal.github.io/arabic-franco/>

## الترخيص / License

Dual-licensed under **MIT OR Apache-2.0** — see [LICENSE-MIT](LICENSE-MIT)
and [LICENSE-APACHE](LICENSE-APACHE). / مرخّص ترخيصًا مزدوجًا **MIT OR Apache-2.0**.
