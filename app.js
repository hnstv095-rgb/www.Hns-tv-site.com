/* =============================================================================
   app.js — website yahan se shuru hoti hai
   • URL dekh kar sahi page dikhata hai (router)
   • Header ka search, mobile menu, buttons (save, copy, share, autoplay)
   • Data: data/channel.js (window.HNSTV_DATA) — koi server nahi
   ============================================================================= */
import { hydrateIcons, icon } from "./icons.js";
import {
  state, initData, applyCatalog, configureRouter, currentRoute, navigate, href, esc, thumb, titleOf, debounce,
  searchAll, saved, autoplay, watched, onStoreChange, toast, copyText, refreshLatest, pwa, device, setupPWA,
} from "./core.js";
import { saveButton, openShorts, closeShorts, setupShortsModal, installBannerHTML } from "./components.js";
import * as pages from "./pages.js";
import { codePage } from "./code.js";
import {
  PROTECTED, initAuth, isLoggedIn, requireLogin, logout, onAuthChange, updateAuthUI, closeAuthMenu, toggleAuthMenu,
  togglePassword, loginPage, signupPage, forgotPage, resetPage,
} from "./auth.js";
import { coursesPage, coursePage, payPage, loginForPay } from "./courses.js";
import { adminPage } from "./admin.js";
import { backend, startBackend } from "./backend.js";

let booted = false;
let cleanup = null;

/* ---------------- Router: URL → page ---------------- */
function pageFor(route) {
  const [section = "", param] = route.segments;
  const q = route.query;
  // 🔐 Protected sections — guest ko login page (login ke baad wapas yahin)
  if (PROTECTED[section] && !isLoggedIn()) {
    const qs = q.toString();
    return loginPage(new URLSearchParams({ next: route.path + (qs ? `?${qs}` : "") }));
  }
  switch (section) {
    case "": return pages.homePage();
    case "login": return loginPage(q);
    case "signup": return signupPage(q);
    case "forgot-password": return forgotPage();
    case "reset-password": return resetPage(q);
    case "videos": return pages.videosPage(q);
    case "shorts": return pages.shortsPage(q);
    case "series": return param ? pages.seriesPage(param, q) : pages.seriesListPage();
    case "watch": return param ? pages.watchPage(param) : pages.notFoundPage();
    case "live": return pages.livePage();
    case "about": return pages.aboutPage();
    case "search": return pages.searchPage(q.get("q") || "");
    case "my-list": return pages.myListPage();
    case "app": return pages.appPage();
    case "posts": return pages.postsPage();
    case "courses": return param ? coursePage(param, q) : coursesPage();   // 💰 paid videos folder
    case "pay": return param ? payPage(param) : coursesPage();              // 💳 Easypaisa payment
    case "admin": return adminPage(q); // 🛠 Admin panel
    case "code": return codePage();
    default: return pages.notFoundPage();
  }
}

function render({ keepScroll = false } = {}) {
  if (cleanup) {
    try { cleanup(); } catch { /* ignore */ }
    cleanup = null;
  }
  closeShorts();
  closeMenus();
  const route = currentRoute();
  let page;
  try {
    page = pageFor(route);
  } catch (err) {
    console.error(err);
    page = pages.notFoundPage();
  }
  const app = document.getElementById("app");
  app.innerHTML = page.html;
  app.classList.remove("page-enter");
  void app.offsetWidth;
  app.classList.add("page-enter");
  document.title = page.title;
  updateNav(route.path);
  updateInstallBanner();
  if (!keepScroll) window.scrollTo(0, 0);
  if (page.mount) {
    try {
      const c = page.mount(app);
      if (typeof c === "function") cleanup = c;
    } catch (err) {
      console.error(err); // ek page ka masla poori website na roke
    }
  }
}

function updateNav(path) {
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const p = a.dataset.nav;
    const on = p === "/" ? path === "/" : path === p || path.startsWith(`${p}/`);
    a.classList.toggle("active", on);
  });
}

/* ---------------- Header: menu, mobile search, saved badge ---------------- */
function closeMenus() {
  const drawer = document.getElementById("drawer");
  if (drawer && !drawer.hidden) {
    drawer.hidden = true;
    document.body.classList.remove("no-scroll");
  }
  const ms = document.getElementById("mobile-search");
  const toggle = document.getElementById("search-toggle");
  if (ms && !ms.hidden) {
    ms.hidden = true;
    if (toggle) toggle.innerHTML = icon("search");
  }
  document.querySelectorAll(".search-dropdown").forEach((d) => (d.hidden = true));
  closeAuthMenu();
}

function updateSavedBadge() {
  const el = document.getElementById("saved-count");
  if (!el) return;
  const n = saved.list().length;
  el.textContent = n;
  el.hidden = n === 0;
}

function setupHeader() {
  const header = document.getElementById("site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const drawer = document.getElementById("drawer");
  const menuBtn = document.getElementById("menu-open");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      drawer.hidden = false;
      document.body.classList.add("no-scroll");
    });
    drawer.addEventListener("click", (e) => {
      if (e.target.closest("[data-drawer-close]") || e.target.closest("a")) {
        drawer.hidden = true;
        document.body.classList.remove("no-scroll");
      }
    });
  }

  const ms = document.getElementById("mobile-search");
  const toggle = document.getElementById("search-toggle");
  if (ms && toggle) {
    toggle.addEventListener("click", () => {
      ms.hidden = !ms.hidden;
      toggle.innerHTML = icon(ms.hidden ? "search" : "x");
      if (!ms.hidden) ms.querySelector("input").focus();
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------------- Live search dropdown (muft.pk jaisa) ---------------- */
function setupSearchBoxes() {
  document.querySelectorAll("[data-search]").forEach((box) => {
    const form = box.querySelector("form");
    const input = box.querySelector("input");
    const dd = box.querySelector(".search-dropdown");
    const close = () => (dd.hidden = true);
    const draw = () => {
      const q = input.value.trim();
      if (!q) return close();
      const res = searchAll(q);
      const total = res.series.length + res.videos.length;
      dd.innerHTML = total === 0
        ? `<p class="sd-empty">Koi result nahi mila — doosra lafz try karein.</p>`
        : res.series.slice(0, 3).map((s) => `<a class="sd-item" href="${href(`/series/${s.slug}`)}"><span class="sd-emoji">${s.emoji}</span><span class="sd-text"><span class="sd-title">${esc(s.name)}</span><span class="sd-sub">Series • ${s.video_ids.length} videos</span></span></a>`).join("") +
          res.videos.slice(0, 6).map((v) => `<a class="sd-item" href="${href(v.kind === "short" ? `/shorts?v=${v.id}` : `/watch/${v.id}`)}"><img class="sd-thumb" src="${thumb(v.id, "mq")}" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="sd-text"><span class="sd-title clamp-2" dir="auto">${esc(titleOf(v))}</span><span class="sd-sub">${v.kind === "live" ? "Live replay" : v.kind}</span></span></a>`).join("") +
          `<a class="sd-all" href="${href(`/search?q=${encodeURIComponent(q)}`)}">Sab ${total} results dekhein →</a>`;
      dd.hidden = false;
    };
    input.addEventListener("input", debounce(draw, 120));
    input.addEventListener("focus", draw);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { close(); input.blur(); }
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      close();
      input.blur();
      navigate(`/search?q=${encodeURIComponent(q)}`);
    });
    dd.addEventListener("click", (e) => {
      if (e.target.closest("a")) { close(); input.value = ""; }
    });
    document.addEventListener("click", (e) => {
      if (!box.contains(e.target)) close();
    });
  });
}

/* ---------------- Saare buttons ek jagah se (event delegation) ---------------- */
function setupGlobalEvents() {
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".auth-slot")) closeAuthMenu();
    const el = e.target.closest("[data-short-index], [data-action], a");
    if (!el) return;

    if (el.hasAttribute("data-short-index")) {
      const box = el.closest("[data-shorts]");
      if (!box) return;
      const ids = box.dataset.shorts.split(",").filter(Boolean);
      const index = Number(el.dataset.shortIndex);
      if (!isLoggedIn()) {
        requireLogin(`/shorts${ids[index] ? `?v=${ids[index]}` : ""}`); // 🔐 Shorts ke liye login
        return;
      }
      openShorts(ids, index);
      return;
    }

    const action = el.dataset.action;
    if (action === "auth-menu") {
      toggleAuthMenu();
    } else if (action === "logout") {
      closeMenus();
      logout().then(() => {
        const section = currentRoute().segments[0] || "";
        if (PROTECTED[section] || section === "login" || section === "signup") navigate("/");
        else render({ keepScroll: true });
      });
    } else if (action === "toggle-password") {
      togglePassword(el);
    } else if (action === "login-for-pay") {
      loginForPay(el.dataset.next || "/courses");
    } else if (action === "copy") {
      copyText(el.dataset.url, el.dataset.toast || undefined);
      el.classList.add("copied");
      const label = el.querySelector("span");
      const old = label ? label.textContent : "";
      if (label) label.textContent = "Copied ✓";
      setTimeout(() => {
        el.classList.remove("copied");
        if (label) label.textContent = old;
      }, 2000);
    } else if (action === "share") {
      if (navigator.share) navigator.share({ title: el.dataset.title, url: el.dataset.url }).catch(() => {});
      else copyText(el.dataset.url);
    } else if (action === "save") {
      const on = saved.toggle(el.dataset.id);
      el.outerHTML = saveButton(el.dataset.id);
      toast(on ? "Meri List mein save ho gayi 🔖" : "Meri List se hata di gayi");
    } else if (action === "autoplay") {
      autoplay.set(!autoplay.get());
      document.querySelectorAll('[data-action="autoplay"]').forEach((b) => b.setAttribute("aria-pressed", String(autoplay.get())));
    } else if (action === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (action === "clear-saved") {
      saved.clear();
      render({ keepScroll: true });
    } else if (action === "clear-history") {
      watched.clear();
      render({ keepScroll: true });
    } else if (action === "load-live") {
      const box = document.querySelector("[data-live]");
      if (box) box.innerHTML = `<iframe src="https://www.youtube.com/embed/live_stream?channel=${encodeURIComponent(state.channel.id)}&autoplay=1" title="HNS TV Live" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    } else if (action === "scroll-series") {
      const s = document.getElementById("series");
      if (s) s.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (action === "install-app") {
      installApp(el);
    } else if (action === "close-apk-steps") {
      const box = document.getElementById("apk-steps");
      if (box) box.hidden = true;
    } else if (action === "dismiss-install") {
      try {
        localStorage.setItem(DISMISS_KEY, String(Date.now()));
      } catch {
        /* ignore */
      }
      updateInstallBanner();
    } else if (action === "download-apk") {
      downloadApk();
    } else if (action === "post-more") {
      const text = el.previousElementSibling;
      if (text) el.textContent = text.classList.toggle("clamp-8") ? "Mazeed parhein" : "Kam dikhayein";
    } else if (el.tagName === "A") {
      handleLink(e, el);
    }
  });
}

/** Dynamic HTML mein "/path" links ko "#/path" bana do (hash routing) */
function handleLink(e, a) {
  const url = a.getAttribute("href") || "";
  if (!url.startsWith("/") || url.startsWith("//") || a.target === "_blank" || a.hasAttribute("download")) return;
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  navigate(url);
}

/* ---------------- Thumbnail na mile to doosra try karo ---------------- */
function setupImageFallback() {
  const next = (img) => {
    const list = (img.dataset.fallback || "").split("|").filter(Boolean);
    if (!list.length) return;
    img.src = list.shift();
    if (list.length) img.dataset.fallback = list.join("|");
    else delete img.dataset.fallback;
  };
  document.addEventListener("error", (e) => {
    if (e.target && e.target.tagName === "IMG") next(e.target);
  }, true);
  document.addEventListener("load", (e) => {
    const t = e.target;
    if (t && t.tagName === "IMG" && t.dataset.fallback && t.naturalWidth > 0 && t.naturalWidth <= 120) next(t);
  }, true);
}

/* ---------------- Mobile App: install banner, install button, Android APK ---------------- */
const DISMISS_KEY = "hnstv:install-dismissed";
let bannerReady = false;

function bannerDismissed() {
  try {
    return Date.now() - Number(localStorage.getItem(DISMISS_KEY) || 0) < 3 * 86400000; // 3 din tak dobara nahi
  } catch {
    return false;
  }
}

function updateInstallBanner() {
  const el = document.getElementById("install-banner");
  if (!el) return;
  const page = currentRoute().segments[0] || "";
  const show =
    bannerReady && state.shell === "web" && !pwa.installed() && page !== "app" && !bannerDismissed() &&
    (pwa.canPrompt() || device.mobile);
  el.hidden = !show;
  document.body.classList.toggle("has-install-banner", show);
}

function setupInstallBanner() {
  const el = document.getElementById("install-banner");
  if (!el || state.shell !== "web") return;
  el.innerHTML = installBannerHTML();
  setTimeout(() => {
    bannerReady = true;
    updateInstallBanner();
  }, 4000);
  pwa.onChange(updateInstallBanner);
}

async function installApp(button) {
  // Android + APK mojood → seedha APK install (user ki pasand); "Bina APK" wala button PWA hi karta hai
  if (device.android && state.apk && !(button && button.hasAttribute("data-pwa-only"))) {
    downloadApk();
    return;
  }
  if (pwa.canPrompt()) {
    const outcome = await pwa.prompt();
    if (outcome === "accepted") toast("✅ Shukriya! HNS TV App install ho rahi hai…");
    return;
  }
  if ((currentRoute().segments[0] || "") !== "app") {
    navigate("/app");
    return;
  }
  const steps = document.querySelector(device.ios ? "[data-steps='ios']" : "[data-steps='android']");
  if (steps) steps.scrollIntoView({ behavior: "smooth", block: "center" });
  toast(device.ios ? "👇 iPhone: Share → Add to Home Screen" : "👇 Chrome menu (⋮) → Install app / Add to Home screen");
}

async function downloadApk() {
  if (!state.apk) return;
  let url = state.apk;
  try {
    if (url.startsWith("data:")) {
      const blob = await (await fetch(url)).blob();
      url = URL.createObjectURL(new Blob([blob], { type: "application/vnd.android.package-archive" }));
    }
    const a = document.createElement("a");
    a.href = url;
    a.download = "HNS-TV.apk";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    showApkSteps();
  } catch {
    toast("⚠️ Download nahi ho saka — website ko Chrome mein khol kar dobara koshish karein");
  }
}

/** APK download shuru hone ke baad — screen par saaf hidayat (notification → tap → Install) */
function showApkSteps() {
  toast("📥 HNS-TV.apk download ho rahi hai…");
  let box = document.getElementById("apk-steps");
  if (!box) {
    box = document.createElement("div");
    box.id = "apk-steps";
    box.className = "apk-steps";
    box.setAttribute("role", "dialog");
    document.body.appendChild(box);
  }
  box.innerHTML = `<div class="apk-steps-card">
    <button type="button" class="ib-close" data-action="close-apk-steps" aria-label="Band karein">${icon("x")}</button>
    <div class="apk-steps-head">${icon("download")}<b>HNS-TV.apk download ho rahi hai</b></div>
    <ol class="steps">
      <li>Upar notification ya <b>Downloads</b> mein <b>HNS-TV.apk</b> par tap karein</li>
      <li>Mobile poochay to <b>"Allow from this source"</b> (Unknown apps) ON karein</li>
      <li><b>Install</b> → <b>Open</b> — HNS TV app tayyar ✅</li>
    </ol>
    <p class="muted small">Download na dikhe to Chrome menu ⋮ → Downloads dekhein. iPhone par APK nahi chalti — wahan Share → Add to Home Screen.</p>
    <button type="button" class="btn btn-navy" data-action="close-apk-steps">Theek hai</button>
  </div>`;
  box.hidden = false;
}

/* ---------------- Footer ki series list ---------------- */
function fillShell() {
  if (state.images.logo) document.querySelectorAll("img[data-logo]").forEach((img) => { img.src = state.images.logo; img.referrerPolicy = "no-referrer"; });
  const fs = document.getElementById("footer-series");
  if (fs) {
    fs.innerHTML = state.series
      .filter((s) => s.slug !== "all-videos")
      .slice(0, 6)
      .map((s) => `<li><a href="${href(`/series/${s.slug}`)}">${s.emoji} ${esc(s.name)}</a></li>`)
      .join("");
  }
  const fc = document.getElementById("footer-count");
  if (fc) fc.textContent = state.videos.length;
  updateSavedBadge();
}

/* ---------------- START ---------------- */
export async function boot(cfg) {
  if (booted || !document.getElementById("app")) return;
  booted = true;
  cfg = cfg || {
    data: window.HNSTV_DATA || {},
    apk: "app/HNS-TV.apk", // Android app (website ke saath wali file)
    icons: { icon192: "icons/icon-192.png", icon512: "icons/icon-512.png", apple: "icons/apple-touch-icon.png" },
  };
  initData(cfg);
  document.body.classList.toggle("shell-android", state.shell === "android");
  document.body.classList.toggle("is-app", pwa.installed());
  document.body.classList.toggle("has-source", !!(state.source && state.source.files && state.source.files.length));
  configureRouter("hash", () => render());            // #/videos — har static host aur file:// par chalta hai
  document.querySelectorAll('a[href^="/"]').forEach((a) => {
    const h = a.getAttribute("href");
    if (!h.startsWith("//")) a.setAttribute("href", `#${h}`);
  });
  hydrateIcons(document);
  fillShell();
  setupHeader();
  setupSearchBoxes();
  setupShortsModal();
  setupGlobalEvents();
  setupImageFallback();
  setupPWA();
  setupInstallBanner();
  // ☁️ Backend (Firebase ya local) — pehle login state, PHIR pehla render (warna logged-in user ko bhi login page dikhta)
  let firstRender = false;
  const doFirstRender = () => {
    if (firstRender) return;
    firstRender = true;
    updateAuthUI();
    window.addEventListener("hashchange", () => render());
    render();
  };
  const authTimeout = setTimeout(doFirstRender, 2500); // Firebase slow ho to bhi website ruke nahi
  startBackend()
    .then(() => initAuth())
    .catch(() => {})
    .finally(async () => {
      clearTimeout(authTimeout);
      doFirstRender();
      onAuthChange(() => {
        updateAuthUI();
        refreshOwned();
        const section = currentRoute().segments[0] || "";
        if (PROTECTED[section] || /^(login|signup|admin|pay|courses|watch)$/.test(section)) render({ keepScroll: true });
      });
      await refreshOwned();
      try {
        const cat = await backend.catalog.get();
        if (cat && cat.data && (cat.data.generated_at || "") > (state.generatedAt || "")) {
          applyCatalog(cat.data);
          fillShell();
          render({ keepScroll: true });
        }
      } catch {
        /* catalog optional */
      }
    });

  // Nayi videos (YouTube RSS)
  refreshLatest().then(({ added }) => {
    if (!added.length) return;
    toast(`🎉 ${added.length} nayi video${added.length > 1 ? "s" : ""} HNS TV par aayi hai!`);
    fillShell();
    const section = currentRoute().segments[0] || "";
    if (!["watch", "series", "shorts", "admin"].includes(section)) render({ keepScroll: true });
  });
}

async function refreshOwned() {
  try {
    const owned = await backend.courses.owned();
    const changed = JSON.stringify(owned) !== JSON.stringify(state.owned);
    state.owned = owned;
    if (changed && /^(courses|pay)$/.test(currentRoute().segments[0] || "")) render({ keepScroll: true });
  } catch {
    /* ignore */
  }
}

// Website khud shuru — data/channel.js (window.HNSTV_DATA) ke saath
if (!window.HNSTV && document.getElementById("app")) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
}
