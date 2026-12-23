// auth.js — مدیریت نشست، هش رمز، لاگین/ثبت‌نام
// وابسته به config.js

const SESSION_KEY = "pv_session_v1";
const HASH_SALT = "pixelverse::v1";

async function hashPassword(password) {
    if (window.crypto && window.crypto.subtle) {
        const data = new TextEncoder().encode(HASH_SALT + ":" + password);
        const buffer = await crypto.subtle.digest("SHA-256", data);
        return Array.from(new Uint8Array(buffer))
            .map(b => b.toString(16).padStart(2, "0"))
            .join("");
    }
    // fallback برای محیط‌های غیر امن (file://)
    let h = 0;
    const s = HASH_SALT + ":" + password;
    for (let i = 0; i < s.length; i++) {
        h = ((h << 5) - h) + s.charCodeAt(i);
        h |= 0;
    }
    return "fallback_" + Math.abs(h).toString(16) + "_" + s.length;
}

function saveSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({
        id: user.id,
        username: user.username,
        loggedInAt: Date.now()
    }));
}

function getSession() {
    try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (!raw) return null;
        const s = JSON.parse(raw);
        return (s && s.username) ? s : null;
    } catch {
        return null;
    }
}

function clearSession() {
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem("username"); // پاکسازی نسخه قبلی
}

function requireAuth() {
    const s = getSession();
    if (!s) {
        window.location.href = "login.html";
        return null;
    }
    return s;
}

function redirectIfLoggedIn() {
    if (getSession()) {
        window.location.href = "chat.html";
    }
}

function logout() {
    clearSession();
    window.location.href = "index.html";
}

async function apiLogin(username, password) {
    const hash = await hashPassword(password);
    const res = await fetch(APP_CONFIG.supabaseUrl + "/rest/v1/rpc/login_user", {
        method: "POST",
        headers: SUPABASE_JSON_HEADERS,
        body: JSON.stringify({ p_username: username, p_password: hash })
    });
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) {
        throw new Error("نام کاربری یا رمز عبور اشتباه است");
    }
    return data[0];
}

async function apiRegister(username, password) {
    const hash = await hashPassword(password);
    const res = await fetch(APP_CONFIG.supabaseUrl + "/rest/v1/rpc/register_user", {
        method: "POST",
        headers: SUPABASE_JSON_HEADERS,
        body: JSON.stringify({ p_username: username, p_password: hash })
    });
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    const result = Array.isArray(data) ? data[0] : data;
    if (!result || !result.success) {
        const code = result && result.error_code;
        if (code === "username_taken") throw new Error("این نام کاربری قبلاً ثبت شده است");
        if (code === "username_too_short") throw new Error("نام کاربری باید حداقل ۳ کاراکتر باشد");
        if (code === "username_invalid") throw new Error("نام کاربری فقط می‌تواند شامل حروف، اعداد و _ باشد");
        if (code === "password_too_short") throw new Error("رمز عبور باید حداقل ۶ کاراکتر باشد");
        throw new Error("خطا در ثبت‌نام");
    }
    return { id: result.id, username: result.username };
}
