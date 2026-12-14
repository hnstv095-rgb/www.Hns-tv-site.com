/* =============================================================================
   courses.js — 💰 PAID VIDEOS (courses) + 💳 Easypaisa payment
   -----------------------------------------------------------------------------
   • Free playlists par "FREE" likha hai; paid (unlisted/private) playlists
     alag "📁 Paid Videos" folder mein "PAID VIDEOS" + qeemat ke saath dikhti hain
   • Paid course par click → Easypaisa payment page: Easypaisa number (bara),
     "Easypaisa App kholein", WhatsApp par screenshot, "Maine pay kar diya" form
   • Kharidne ke baad (admin ki tasdeeq) course page par videos chalti hain
   • Paid videos ki IDs backend (Firebase) sirf kharidne wale ko deta hai
   ============================================================================= */
import { icon } from "./icons.js";
import {
  state, esc, href, navigate, toast, copyText, titleOf, hasUrdu, formatViews, timeAgo, formatTotal, durationToSec,
  findCourse, isOwned, formatPrice, siteUrl, watched, autoplay, device, openExternal,
} from "./core.js";
import { sectionHeader, pageHero, emptyState, videoRow, autoplaySwitch, mountPlayer, askBox, mountAsk } from "./components.js";
import { isLoggedIn, requireLogin } from "./auth.js";
import { backend } from "./backend.js";

/* =============================================================================
   Easypaisa helpers
   ============================================================================= */
const pay = () => state.payment || {};
const digits = (s) => String(s || "").replace(/\D/g, "");
/** 03442572441 → 0344 2572441 (parhne mein aasan) */
export const prettyNumber = (n) => {
  let d = digits(n);
  if (d.length === 12 && d.startsWith("92")) d = `0${d.slice(2)}`; // 923442572441 → 03442572441
  return d.length === 11 ? `${d.slice(0, 4)} ${d.slice(4)}` : String(n || "");
};
const waNumber = () => digits(pay().whatsapp) || (digits(pay().number).startsWith("0") ? `92${digits(pay().number).slice(1)}` : digits(pay().number));

/** Easypaisa app kholne ka link — Android: app (ya Play Store), iPhone: App Store, computer: website */
export function easypaisaLink() {
  const p = pay();
  const pkg = p.android_package || "pk.com.telenor.phoenix";
  if (device.android) {
    const fallback = encodeURIComponent(`https://play.google.com/store/apps/details?id=${pkg}`);
    return `intent://pay#Intent;scheme=easypaisa;package=${pkg};S.browser_fallback_url=${fallback};end`;
  }
  if (device.ios) return `https://apps.apple.com/pk/app/id${p.ios_app_id || "1227725092"}`;
  return "https://easypaisa.com.pk/";
}

const whatsappLink = (text) => `https://wa.me/${waNumber()}?text=${encodeURIComponent(text)}`;

/* =============================================================================
   CARDS & SECTIONS
   ============================================================================= */
export const paidBadge = () => `<span class="badge-paid">${icon("lock")} Paid Videos</span>`;

export function courseCard(c) {
  const owned = isOwned(c.slug);
  const count = c.count || (c.titles || []).length;
  const link = href(owned ? `/courses/${c.slug}` : `/pay/${c.slug}`);
  return `<a class="card series-card course-card${owned ? " owned" : ""}" href="${link}">
    <div class="thumb course-thumb">
      <span class="course-emoji">${c.emoji || "🎓"}</span>
      <div class="series-count">${icon("list-video")}<b>${count}</b><span>Videos</span></div>
      ${owned ? `<span class="free-tag owned-tag">${icon("circle-check")} Kharida hua</span>` : `<span class="free-tag paid-tag">${icon("lock")} Paid Videos</span>`}
      <span class="course-price">${formatPrice(c)}</span>
    </div>
    <div class="series-body">
      <p class="series-urdu"><span>${c.emoji || "🎓"}</span><span class="naskh">${esc(c.urdu || "")}</span></p>
      <h3 class="series-title clamp-2">${esc(c.name)}</h3>
      <p class="series-desc clamp-3" dir="auto">${esc(c.description || `${c.name} — mukammal course. Fees ${formatPrice(c)} Easypaisa se bhejein aur course khol lein.`)}</p>
      <div class="series-foot">
        <span>${icon("video")} ${count} videos</span>
        <span class="course-foot-price">${formatPrice(c)}</span>
        <span class="series-go">${owned ? `Dekhein ${icon("arrow-right")}` : `${icon("smartphone")} Easypaisa`}</span>
      </div>
    </div>
  </a>`;
}

/** Home page ka "📁 Paid Videos" folder */
export function paidFolderSection() {
  if (!state.courses.length) return "";
  return `<section class="section" id="paid-videos"><div class="container">
    <div class="folder">
      <div class="folder-tab">${icon("lock")} <span>Paid Videos</span><small>Private / Unlisted courses</small></div>
      <div class="folder-body">
        ${sectionHeader({ title: "📁 Paid", highlight: "Courses", subtitle: "Fees Easypaisa se bhejein — tasdeeq ke baad course khul jata hai", action: `<a class="view-all" href="${href("/courses")}">Sab Courses <span aria-hidden="true">→</span></a>` })}
        <div class="grid grid-series">${state.courses.map(courseCard).join("")}</div>
      </div>
    </div>
  </div></section>`;
}

/* =============================================================================
   PAGE: /courses — paid videos ka folder
   ============================================================================= */
export function coursesPage() {
  const p = pay();
  const html = `
    ${pageHero("📁 Paid Videos", `Paid <span class="text-gradient">Courses</span>`, `Yeh courses free nahi — fees <b>Easypaisa ${esc(prettyNumber(p.number))}</b> par bhejein, tasdeeq ke baad course aap ke account mein khul jata hai.`)}
    <div class="container mt-8">
      ${state.courses.length
        ? `<div class="folder"><div class="folder-tab">${icon("lock")} <span>Paid Videos</span><small>${state.courses.length} courses</small></div><div class="folder-body"><div class="grid grid-series">${state.courses.map(courseCard).join("")}</div></div></div>`
        : emptyState("📁", "Abhi koi paid course nahi", "Jab channel par paid course aayega, woh yahan nazar aayega.")}
      <div class="how-pay card">
        <h2>${icon("smartphone", "red")} Kaise kharidein?</h2>
        <ol class="steps">
          <li>Course par tap karein — Easypaisa payment page khulega</li>
          <li>Easypaisa app mein <b>Send Money → Mobile Account</b> → <b>${esc(prettyNumber(p.number))}</b> (${esc(p.title || "HNS TV")}) → fees bhejein</li>
          <li>Payment ke baad <b>"Maine pay kar diya"</b> form mein Transaction ID likhein — ya WhatsApp <b>${esc(prettyNumber(p.whatsapp || p.number))}</b> par screenshot bhejein</li>
          <li>HNS TV team tasdeeq karegi — course aap ke account mein khul jayega ✅</li>
        </ol>
      </div>
    </div>`;
  return { title: "Paid Courses ┃ HNS TV", html };
}

/* =============================================================================
   PAGE: /pay/<slug> — 💳 Easypaisa payment
   ============================================================================= */
export function payPage(slug) {
  const c = findCourse(slug);
  if (!c) return notFound();
  if (isOwned(c.slug)) return coursePage(slug, new URLSearchParams());
  const p = pay();
  const count = c.count || (c.titles || []).length;
  const price = formatPrice(c);
  const cloud = backend.mode === "firebase";
  const waText = `Assalam o Alaikum HNS TV,\nMaine "${c.name}" ki fees ${price} Easypaisa (${prettyNumber(p.number)}) par bhej di hai.\nMera naam: ${state.user ? state.user.name : "____"}\nMera email (website account): ${state.user ? state.user.email : "____"}\nTransaction ID: ____\nScreenshot neeche hai 👇`;

  const html = `
    <div class="breadcrumb"><div class="container"><a href="${href("/")}">Home</a><span>/</span><a href="${href("/courses")}">Paid Courses</a><span>/</span><b>${esc(c.name)}</b></div></div>
    <div class="container pay-layout mt-6">
      <div class="main-col">
        <!-- Course info -->
        <div class="panel course-head">
          <span class="course-emoji-big">${c.emoji || "🎓"}</span>
          <div class="course-head-text">
            <div class="tags">${paidBadge()}<span class="tag">${count} videos</span>${c.status === "private" ? `<span class="tag">${icon("clock")} Videos jald available</span>` : ""}</div>
            <h1 class="watch-title">${esc(c.name)}</h1>
            <p class="naskh course-urdu" dir="rtl">${esc(c.urdu || "")}</p>
            <p class="course-price-big">${price} <small>— ek dafa fees, hamesha ke liye access</small></p>
          </div>
        </div>

        <!-- 💳 Easypaisa -->
        <div class="panel ep-card">
          <div class="ep-head">
            <span class="ep-logo">easypaisa</span>
            <div><h2>Easypaisa se Payment</h2><p>Mobile Account par <b>${price}</b> bhejein</p></div>
          </div>
          <!-- Easypaisa number — bara aur numaya, theek neeche seedhe Easypaisa + WhatsApp button -->
          <div class="ep-number-box">
            <span class="ep-number-label">${icon("smartphone")} Easypaisa Mobile Account</span>
            <b class="ep-number-big" dir="ltr">${esc(prettyNumber(p.number))}</b>
            <span class="ep-number-title">${esc(p.title || "HNS TV")} • ${price}</span>
            <div class="ep-direct">
              <a class="btn btn-white btn-lg" href="${esc(easypaisaLink())}" target="_blank" rel="noopener" data-ep-open>${icon("smartphone")} Easypaisa</a>
              <a class="btn btn-wa btn-lg" href="${esc(whatsappLink(waText))}" target="_blank" rel="noopener">${icon("whatsapp")} WhatsApp</a>
            </div>
            <button type="button" class="ep-copy" data-action="copy" data-url="${esc(digits(p.number))}" data-toast="Easypaisa number copy ho gaya ✅">${icon("copy")} <span>Number copy karein</span></button>
          </div>
          <div class="ep-details">
            <div class="ep-row"><span>Amount</span><b class="ep-amount">${price}</b><button type="button" class="btn btn-soft btn-sm" data-action="copy" data-url="${c.price}" data-toast="Raqam copy ho gayi ✅">${icon("copy")} <span>Copy</span></button></div>
            <div class="ep-row ep-row-wa"><span>WhatsApp</span><b dir="ltr">${esc(prettyNumber(p.whatsapp || p.number))}</b><a class="btn btn-wa btn-sm" href="${esc(whatsappLink(waText))}" target="_blank" rel="noopener">${icon("whatsapp")} <span>Screenshot bhejein</span></a></div>
            <ol class="steps ep-steps">
              <li>Easypaisa app → <b>Send Money</b> → <b>Mobile Account</b></li>
              <li>Number <b>${esc(prettyNumber(p.number))}</b> (${esc(p.title || "HNS TV")}) aur raqam <b>${price}</b> likh kar bhejein</li>
              <li>Receipt ka <b>Transaction ID (TID)</b> neeche form mein likhein — ya WhatsApp <b>${esc(prettyNumber(p.whatsapp || p.number))}</b> par screenshot bhejein</li>
            </ol>
          </div>
        </div>

        <!-- ✅ Maine pay kar diya -->
        <div class="panel" data-paid-form>
          <h2 class="panel-title">${icon("check")} Maine pay kar diya — course kholein</h2>
          ${!isLoggedIn()
            ? `<p class="section-sub">Course aap ke account mein khulta hai — pehle login ya free account banayein, phir yahan Transaction ID likhein.</p>
               <div class="actions mt-6"><button type="button" class="btn btn-red" data-action="login-for-pay" data-next="/pay/${esc(c.slug)}">${icon("log-in")} Login / Sign Up</button></div>`
            : cloud
              ? `<p class="section-sub">Payment ke baad yeh form bharein — HNS TV team Easypaisa mein raqam check kar ke course khol degi (aksar chand ghanton mein).</p>
                 <div class="pay-status" data-pay-status hidden></div>
                 <form class="auth-form pay-form" novalidate>
                   <label class="auth-field"><span>Aap ka Easypaisa number (jis se paise bheje)</span><div class="auth-input"><input name="sender_number" inputmode="tel" placeholder="03XXXXXXXXX" required></div></label>
                   <label class="auth-field"><span>Transaction ID (TID)</span><div class="auth-input"><input name="tid" placeholder="Easypaisa receipt / SMS mein likha hota hai" required></div><p class="auth-hint">Misal: 12345678901 — SMS ya app ki receipt mein "TID" / "Transaction ID"</p></label>
                   <label class="auth-field"><span>Note (optional)</span><div class="auth-input"><input name="note" maxlength="300" placeholder="Koi baat batani ho"></div></label>
                   <div class="auth-error" role="alert" hidden></div>
                   <button type="submit" class="btn btn-red btn-lg">${icon("send")} Payment Ki Ittila Bhejein</button>
                 </form>`
              : `<p class="section-sub">Payment ke baad Easypaisa receipt ka screenshot WhatsApp <b>${esc(prettyNumber(p.whatsapp || p.number))}</b> par bhejein — HNS TV team tasdeeq kar ke aap ka course khol degi.</p>
                 <div class="actions mt-6"><a class="btn btn-wa btn-lg" href="${esc(whatsappLink(waText))}" target="_blank" rel="noopener">${icon("whatsapp")} WhatsApp par Screenshot Bhejein</a></div>`}
        </div>
      </div>

      <aside class="side-col">
        <div class="card episodes">
          <div class="episodes-head">${icon("lock", "orange")}<span>Course Content</span><small>${count} videos</small></div>
          <div class="locked-list">
            ${(c.titles && c.titles.length ? c.titles : Array.from({ length: count }, (_, i) => `Lesson ${i + 1}`)).map((t, i) => `<div class="locked-row"><span class="locked-index">${i + 1}</span><span dir="auto" class="locked-title clamp-2">${esc(t)}</span>${c.durations && c.durations[i] ? `<span class="locked-dur">${esc(c.durations[i])}</span>` : ""}${icon("lock")}</div>`).join("")}
          </div>
          <p class="locked-note">${icon("shield-check")} Payment ki tasdeeq ke baad yeh videos yahin chalengi — website aur app dono mein.</p>
        </div>
      </aside>
    </div>`;

  return {
    title: `Easypaisa Payment — ${c.name} ┃ HNS TV`,
    html,
    mount(root) {
      const form = root.querySelector("form.pay-form");
      if (form) {
        const status = root.querySelector("[data-pay-status]");
        const err = form.querySelector(".auth-error");
        const btn = form.querySelector("button[type=submit]");
        const showStatus = (items, owned) => {
          if (owned.includes(c.slug)) { navigate(`/courses/${c.slug}`); return; }
          const mine = items.filter((x) => x.course === c.slug);
          if (!mine.length) return;
          const last = mine[0];
          status.hidden = false;
          status.innerHTML = last.status === "pending"
            ? `${icon("clock")} <b>Aap ki payment request mil gayi hai</b> (TID ${esc(last.tid)}) — tasdeeq ke baad course khul jayega. <button type="button" class="auth-link" data-action="check-payment">Status dobara check karein</button>`
            : last.status === "rejected"
              ? `${icon("circle-alert")} Pichli request manzoor nahi hui (TID ${esc(last.tid)}) — details check kar ke dobara bhejein ya WhatsApp par raabta karein.`
              : "";
          if (last.status === "pending") form.hidden = true;
        };
        const refresh = () => Promise.all([backend.payments.mine(), backend.courses.owned()]).then(([items, owned]) => { state.owned = owned; showStatus(items, owned); }).catch(() => {});
        refresh();
        status.addEventListener("click", (e) => {
          if (e.target.closest('[data-action="check-payment"]')) { refresh(); toast("Status check ho raha hai…"); }
        });
        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          const d = Object.fromEntries(new FormData(form).entries());
          err.hidden = true;
          btn.disabled = true;
          try {
            const sender = String(d.sender_number || "").replace(/[\s-]/g, "");
            const tid = String(d.tid || "").replace(/\s/g, "").slice(0, 40);
            if (!/^(\+?92|0)?3\d{9}$/.test(sender)) throw new Error("Apna Easypaisa number sahi likhein (03XXXXXXXXX)");
            if (tid.length < 6) throw new Error("Transaction ID (TID) sahi likhein — Easypaisa ke message/receipt mein hota hai");
            const payment = await backend.payments.submit({ course: c.slug, amount: c.price, sender_number: sender, tid, note: String(d.note || "").slice(0, 300) });
            toast("Shukriya! Aap ki payment request mil gayi — tasdeeq ke baad course khul jayega ✅");
            form.hidden = true;
            showStatus([payment], []);
          } catch (ex) {
            err.textContent = ex.message;
            err.hidden = false;
          } finally {
            btn.disabled = false;
          }
        });
      }
      const open = root.querySelector("[data-ep-open]");
      if (open && !device.mobile) {
        open.addEventListener("click", (e) => {
          e.preventDefault();
          toast(`📱 Easypaisa app mobile par kholein — Send Money → ${prettyNumber(pay().number)}`);
          openExternal(open.getAttribute("href"));
        });
      }
    },
  };
}

/* =============================================================================
   PAGE: /courses/<slug> — kharida hua course (player + episodes), warna payment page
   ============================================================================= */
const courseVideosCache = new Map();

export function coursePage(slug, query) {
  const c = findCourse(slug);
  if (!c) return notFound();
  if (!isOwned(c.slug)) return payPage(slug);
  if (!courseVideosCache.has(c.slug)) {
    // kharida hua course → videos backend se (sirf entitled user ko milti hain), phir dobara render
    return {
      title: `${c.name} ┃ HNS TV`,
      html: `<div class="container" style="padding:60px 16px"><div class="loading"><div class="spinner"></div><p>Course load ho raha hai…</p></div></div>`,
      mount() {
        backend.courses.videos(c.slug).then((videos) => {
          courseVideosCache.set(c.slug, videos || []);
          navigate(`/courses/${c.slug}${query.get("v") ? `?v=${query.get("v")}` : ""}`);
        }).catch((e) => toast(`❌ ${e.message}`));
      },
    };
  }
  const vids = courseVideosCache.get(c.slug);
  if (!vids.length) {
    return {
      title: `${c.name} ┃ HNS TV`,
      html: `<div class="container" style="padding:60px 16px">${emptyState("⏳", "Videos jald available hongi", "Aap ka course khula hai, magar is playlist ki videos abhi taiyar nahi. HNS TV team jald upload karegi — tab yeh yahin chalengi.", `<a class="btn btn-navy" href="${href("/courses")}">Paid Courses</a>`)}</div>`,
    };
  }
  const cur = vids.find((v) => v.id === query.get("v")) || vids[0];
  const idx = vids.indexOf(cur);
  const prev = vids[idx - 1];
  const next = vids[idx + 1];
  const epLink = (id) => href(`/courses/${c.slug}?v=${id}`);
  const done = vids.filter((v) => watched.has(v.id)).length;
  const pct = Math.round((done / vids.length) * 100);
  const title = titleOf(cur);
  const totalSec = vids.reduce((a, v) => a + durationToSec(v.duration), 0);

  const html = `
    <div class="breadcrumb"><div class="container"><a href="${href("/")}">Home</a><span>/</span><a href="${href("/courses")}">Paid Courses</a><span>/</span><b>${esc(c.name)}</b></div></div>
    <div class="container layout-series mt-6">
      <div class="main-col">
        <div class="player" data-player></div>
        <div class="panel">
          <div class="tags"><span class="tag tag-green">${icon("circle-check")} Kharida hua course</span><span class="tag tag-red">Lesson ${idx + 1} / ${vids.length}</span><span class="tag">${c.emoji || "🎓"} ${esc(c.name)}</span></div>
          <h1 dir="auto" class="watch-title${hasUrdu(title) ? " is-urdu" : ""}">${esc(title)}</h1>
          <p class="meta-line">${cur.duration ? `<span>${icon("clock")} ${esc(cur.duration)}</span>` : ""}${cur.views ? `<span>${icon("eye")} ${formatViews(cur.views)}</span>` : ""}${cur.date ? `<span>${timeAgo(cur.date)}</span>` : ""}</p>
          <div class="ep-nav">
            <div class="ep-buttons">
              <a class="btn btn-outline" ${prev ? `href="${epLink(prev.id)}"` : 'aria-disabled="true"'}>${icon("chevron-left")} Pichla</a>
              <a class="btn btn-navy" ${next ? `href="${epLink(next.id)}"` : 'aria-disabled="true"'}>Agla Lesson ${icon("chevron-right")}</a>
            </div>
            ${autoplaySwitch("Auto-play next")}
          </div>
        </div>
        <div class="panel">
          <h2 class="panel-title">About This Course</h2>
          <div class="stats-3"><div><b>${vids.length}</b><span>Lessons</span></div><div><b>${formatTotal(totalSec) || "—"}</b><span>Total Time</span></div><div><b>${formatPrice(c)}</b><span>Fees (paid ✓)</span></div></div>
          <p dir="auto" class="desc">${esc(c.description || `${c.name} — HNS TV ka paid course.`)}</p>
        </div>
        ${askBox(cur)}
      </div>
      <aside class="side-col">
        <div class="card episodes">
          <div class="episodes-head">${icon("list-video", "orange")}<span>Course Content</span></div>
          <div class="episodes-progress"><div class="progress-row"><span>${done}/${vids.length} dekh li</span><b>${pct}%</b></div><div class="progress"><div class="progress-bar" style="width:${pct}%"></div></div></div>
          <div class="episodes-list thin-scrollbar">${vids.map((v, k) => videoRow(v, epLink(v.id), { index: k + 1, active: v.id === cur.id, seen: watched.has(v.id) })).join("")}</div>
        </div>
      </aside>
    </div>`;

  return {
    title: `${title} — ${c.name} ┃ HNS TV`,
    html,
    mount(root) {
      const stop = mountPlayer(root.querySelector("[data-player]"), cur.id, {
        title,
        onPlay: () => watched.add(cur.id),
        onEnded: () => {
          watched.add(cur.id);
          if (autoplay.get() && next) navigate(`/courses/${c.slug}?v=${next.id}`);
        },
      });
      mountAsk(root);
      return stop;
    },
  };
}

function notFound() {
  return {
    title: "Course nahi mila ┃ HNS TV",
    html: `<div class="container" style="padding:80px 16px">${emptyState("📁", "Yeh course nahi mila", "Link ghalat ho sakta hai.", `<a class="btn btn-navy" href="${href("/courses")}">Paid Courses</a>`)}</div>`,
  };
}

/** Guest "Maine pay kar diya" ke liye login → wapas isi page */
export function loginForPay(next) {
  requireLogin(next);
}
