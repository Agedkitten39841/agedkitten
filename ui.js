// ui.js — منوی کشویی و اجزای UI مشترک
// وابسته به auth.js

(function () {
    const session = (typeof getSession === "function") ? getSession() : null;
    const activePage = document.body.dataset.page || "";

    const navItems = [
        { href: "index.html",    icon: "🏠", label: "خانه",    key: "home" },
        { href: "products.html", icon: "🛍️", label: "محصولات", key: "products" },
        { href: "chat.html",     icon: "💬", label: "چت",      key: "chat", needAuth: true },
        { href: "profile.html",  icon: "👤", label: "پروفایل", key: "profile", needAuth: true },
    ];

    const navHtml = navItems.map(item => {
        const disabled = item.needAuth && !session;
        return `<a href="${item.href}" class="drawer-link ${activePage === item.key ? "active" : ""} ${disabled ? "disabled" : ""}">
                    <span class="drawer-icon">${item.icon}</span>
                    <span>${item.label}</span>
                </a>`;
    }).join("");

    const footerHtml = session
        ? `<div class="drawer-user">
             <div class="avatar-sm">${session.username.slice(0, 2).toUpperCase()}</div>
             <div class="drawer-username">${escapeHtml(session.username)}</div>
           </div>
           <button id="drawerLogout" class="btn btn-danger btn-block">خروج</button>`
        : `<a href="login.html" class="btn btn-primary btn-block">ورود / ثبت‌نام</a>`;

    const html = `
        <div class="drawer-overlay" id="drawerOverlay"></div>
        <aside class="drawer" id="drawer">
            <div class="drawer-head">
                <span class="brand"><span class="brand-icon">◆</span> Pixel Verse</span>
                <button class="drawer-close" id="drawerClose" aria-label="بستن">✕</button>
            </div>
            <nav class="drawer-nav">${navHtml}</nav>
            <div class="drawer-foot">${footerHtml}</div>
        </aside>
        <button class="menu-fab" id="menuFab" aria-label="منو">☰</button>
    `;

    document.body.insertAdjacentHTML("afterbegin", html);

    const drawer = document.getElementById("drawer");
    const overlay = document.getElementById("drawerOverlay");
    const fab = document.getElementById("menuFab");
    const closeBtn = document.getElementById("drawerClose");

    function open()  { drawer.classList.add("open"); overlay.classList.add("show"); }
    function close() { drawer.classList.remove("open"); overlay.classList.remove("show"); }

    fab.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", close);
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

    document.querySelectorAll(".drawer-link.disabled").forEach(el => {
        el.addEventListener("click", e => {
            e.preventDefault();
            window.location.href = "login.html";
        });
    });

    const logoutBtn = document.getElementById("drawerLogout");
    if (logoutBtn) logoutBtn.addEventListener("click", () => logout());
})();

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
}
