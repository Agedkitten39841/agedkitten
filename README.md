# Pixel Verse

## فایل‌های پروژه
- `index.html` — صفحه اصلی
- `products.html` — محصولات
- `login.html` — ورود / ثبت‌نام
- `chat.html` — چت
- `profile.html` — پروفایل
- `style.css` — استایل مشترک
- `config.js` — تنظیمات Supabase
- `auth.js` — توابع احراز هویت
- `ui.js` — منوی کشویی مشترک
- `supabase-setup.sql` — راه‌اندازی دیتابیس

## مراحل راه‌اندازی

### ۱) دیتابیس
1. وارد Supabase Dashboard شو
2. SQL Editor → محتوای `supabase-setup.sql` را کپی و Run کن
3. در Authentication → Policies بررسی کن که RLS فعال است

### ۲) اجرای پروژه
به‌خاطر `crypto.subtle` و CORS، **نباید** فایل‌ها را با دابل‌کلیک باز کنی.

**روش ۱ — Python (ساده‌ترین):**
```bash
cd مسیر-پروژه
python -m http.server 8000
