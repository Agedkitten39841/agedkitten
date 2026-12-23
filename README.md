# 🎮 Pixel Verse

<div align="center">

![Pixel Verse](docs/screenshots/home.png)

**چت زنده و سبک در مرورگر — بدون نیاز به نصب**

[![Made with HTML](https://img.shields.io/badge/HTML-5-e34f26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS-3-1572b6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-f7df1e?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-3ecf8e?style=flat&logo=supabase&logoColor=white)](https://supabase.com)

</div>

---

## ✨ ویژگی‌ها

- 💬 **چت زنده** — پیام‌ها هر ۲ ثانیه بروزرسانی می‌شوند
- 🔐 **احراز هویت** — ثبت‌نام و ورود با هش SHA-256
- 🔍 **جستجو در پیام‌ها** — فیلتر لحظه‌ای
- 👤 **پروفایل کاربر** — آمار پیام‌ها و اطلاعات
- 📱 **واکنش‌گرا** — موبایل، تبلت، دسکتاپ
- 🌙 **تم تیره مدرن** — گرادیان بنفش/آبی
- ⚡ **بدون فریم‌ورک** — فقط HTML/CSS/JS خالص

---

## 🚀 دمو

🔗 **نسخه زنده:** [your-username.github.io/pixel-verse](https://your-username.github.io/pixel-verse)

---

## 📸 اسکرین‌شات‌ها

| صفحه اصلی | چت | پروفایل |
|:---:|:---:|:---:|
| ![](docs/screenshots/home.png) | ![](docs/screenshots/chat.png) | ![](docs/screenshots/profile.png) |

---

## 🛠️ نصب و راه‌اندازی

### ۱) کلون کردن

```bash
git clone https://github.com/YOUR-USERNAME/pixel-verse.git
cd pixel-verse
```

### ۲) راه‌اندازی دیتابیس

1. وارد [Supabase](https://supabase.com) شو و یک پروژه جدید بساز
2. به بخش **SQL Editor** برو
3. محتوای فایل [`database/supabase-setup.sql`](database/supabase-setup.sql) را کپی و **Run** کن
4. در **Settings → API** مقادیر `Project URL` و `anon public key` را کپی کن
5. در فایل `assets/js/config.js` جایگزین کن:

```js
const APP_CONFIG = {
    supabaseUrl: "https://YOUR-PROJECT.supabase.co",
    supabaseKey: "YOUR-ANON-KEY",
};
```

### ۳) اجرای محلی

> ⚠️ **حتماً** از `localhost` استفاده کن، نه `file://`
> چون `crypto.subtle` فقط در Secure Context کار می‌کند.

```bash
# Python
python -m http.server 8000

# Node.js
npx serve

# VS Code → افزونه Live Server
```

سپس مرورگر: `http://localhost:8000`

---

## 🌐 استقرار روی GitHub Pages

### روش ۱ — از Settings

1. Repository → **Settings** → **Pages**
2. **Source:** `Deploy from a branch`
3. **Branch:** `main` → پوشه `/ (root)`
4. **Save**
5. بعد از ۱-۲ دقیقه: `https://YOUR-USERNAME.github.io/pixel-verse/`

### روش ۲ — GitHub Actions (توصیه‌شده)

فایل `.github/workflows/deploy.yml` بساز:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: '.'

      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

> ✅ **نکته:** GitHub Pages روی **HTTPS** سرو می‌کند، پس `crypto.subtle` بدون مشکل کار می‌کند.

---

## 🔐 امنیت

### درباره‌ی `supabaseKey`

این کلید **publishable / anon** است، نه secret. در Supabase این کلید **برای استفاده در کلاینت طراحی شده** و اشکالی ندارد اگر در GitHub عمومی باشد — **به شرطی که RLS درست تنظیم شده باشد**.

> ⚠️ **هرگز** کلید `service_role` را در کد کلاینت یا GitHub قرار نده!

### محافظت‌ها

| لایه | وضعیت |
|---|---|
| هش رمز عبور (SHA-256 + salt) | ✅ |
| RPC برای ورود/ثبت‌نام | ✅ |
| Row Level Security (RLS) | ✅ |
| عدم دسترسی مستقیم به جدول `profiles` | ✅ |
| جلوگیری از XSS (`textContent`) | ✅ |

### محدودیت‌های شناخته‌شده

- ❌ چون از Supabase Auth استفاده نمی‌شود، RLS نمی‌تواند مالکیت پیام را بررسی کند
- ⚠️ هر کاربر می‌تواند هر پیامی را بخواند (چت عمومی)
- 💡 برای production جدی: به **Supabase Auth** مهاجرت کن

---

## 📁 ساختار پروژه

```
pixel-verse/
├── index.html              # صفحه اصلی
├── products.html           # محصولات
├── login.html              # ورود / ثبت‌نام
├── chat.html               # چت زنده
├── profile.html            # پروفایل
├── assets/
│   ├── css/style.css       # استایل مشترک
│   ├── js/
│   │   ├── config.js       # تنظیمات Supabase
│   │   ├── auth.js         # احراز هویت
│   │   └── ui.js           # کامپوننت‌های مشترک
│   └── images/
├── database/
│   └── supabase-setup.sql  # اسکریپت راه‌اندازی DB
└── docs/
    └── screenshots/
```

---

## 🧪 تست

```bash
# 1) ثبت‌نام
http://localhost:8000/login.html → تب «ثبت‌نام»

# 2) ورود
http://localhost:8000/login.html → تب «ورود»

# 3) چت
http://localhost:8000/chat.html → پیام بفرست

# 4) پروفایل
http://localhost:8000/profile.html → آمار را ببین
```

---

## 🐛 عیب‌یابی

| مشکل | راه‌حل |
|---|---|
| `خطا در ثبت‌نام` | `supabase-setup.sql` را اجرا نکرده‌ای |
| `RPC not found` | توابع SQL ساخته نشده‌اند |
| `crypto.randomUUID is not defined` | روی `file://` هستی → از `localhost` استفاده کن |
| پیام‌ها بدون نام فرستنده | ستون `sender` را به `messages` اضافه کن |
| `Failed to fetch` | کلید Supabase یا URL اشتباه است |

---

## 🗺️ Roadmap

- [x] چت زنده
- [x] احراز هویت
- [x] جستجو در پیام‌ها
- [x] پروفایل کاربر
- [ ] مهاجرت به Supabase Auth
- [ ] حذف پیام توسط خود فرستنده
- [ ] چت خصوصی
- [ ] آواتار آپلودی
- [ ] تم روشن/تیره

---

## 🤝 مشارکت

1. Fork کن
2. Branch جدید: `git checkout -b feature/amazing-feature`
3. Commit: `git commit -m 'Add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Pull Request باز کن

---

## 📄 لایسنس

MIT © [Your Name](https://github.com/YOUR-USERNAME)

---

<div align="center">

**ساخته شده با ❤️ و پیکسل**

</div>
