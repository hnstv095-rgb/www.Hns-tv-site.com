/* =============================================================================
   admin.js — 🛠 Admin panel (#/admin) — pure JavaScript
   -----------------------------------------------------------------------------
   • Payments manzoor/reject → course khul jata hai   • Course access khud dena / wapas lena
   • Users ki list   • Sawalat ke jawab   • 📡 Data refresh (YouTube API) → website par publish
   Firebase mode: admin = config.adminEmails wala account. Local mode: config.adminPassword.
   ============================================================================= */
import { icon } from "./icons.js";
import { CONFIG, state, esc, href, navigate, toast, timeAgo, formatPrice, findCourse, applyCatalog } from "./core.js";
import { pageHero, emptyState } from "./components.js";
import { backend, isAdminEmail } from "./backend.js";
import { isLoggedIn } from "./auth.js";
import { fetchCatalog, channelJsText } from "./youtube-api.js";

const isAdmin = () => !!(state.user && (state.user.admin || isAdminEmail(state.user.email)));
const fmtDate = (s) => (s ? String(s).slice(0, 16).replace("T", " ") : "—");
const courseName = (slug) => (findCourse(slug) || {}).name || slug;

export function adminPage(query) {
  if (!isAdmin()) return loginGate();
  const tab = ["payments", "access", "users", "questions", "data"].includes(query.get("tab")) ? query.get("tab") : "payments";
  const html = `
    ${pageHero("HNS TV Admin", `Admin <span class="text-gradient">Panel</span>`, `${esc(state.user.name)} • ${backend.mode === "firebase" ? "☁️ Firebase (cloud)" : "💾 Local mode — sirf is device ka data"}`)}
    <div class="container mt-8 admin-wrap">
      <nav class="pills admin-tabs">
        ${[["payments", "💳 Payments"], ["access", "🎓 Course access"], ["users", "👥 Users"], ["questions", "💬 Sawalat"], ["data", "📡 Data refresh"]]
          .map(([id, l]) => `<a class="pill${tab === id ? " active" : ""}" href="${href(`/admin?tab=${id}`)}">${l}</a>`).join("")}
      </nav>
      <div class="admin-stats admin-stats-js" data-stats></div>
      <section class="admin-section" data-pane>${`<div class="loading"><div class="spinner"></div><p>Load ho raha hai…</p></div>`}</section>
      ${backend.mode !== "firebase" ? `<p class="admin-local-note">ℹ️ <b>Local mode:</b> accounts, payments aur sawal sirf isi browser mein hain. Sab devices par asli system ke liye <code>js/config.js</code> mein Firebase set karein (free) — tareeqa README mein.</p>` : ""}
    </div>`;
  return { title: "Admin Panel ┃ HNS TV", html, mount: (root) => mountAdmin(root, tab) };
}

function loginGate() {
  const fb = backend.mode === "firebase";
  return {
    title: "Admin Login ┃ HNS TV",
    html: `<div class="auth-page"><div class="auth-main"><div class="card auth-card">
      <div class="auth-head"><span class="auth-head-icon">${icon("shield-check")}</span><h1>Admin Login</h1><p>${fb ? "Admin email wale account se login karein" : "Admin password likhein"}</p></div>
      ${fb
        ? `<div class="auth-form mt-6">${isLoggedIn() ? `<div class="auth-error">Yeh account (${esc(state.user.email)}) admin nahi — config.js → adminEmails mein add karein.</div>` : ""}<a class="btn btn-red btn-lg" href="${href("/login?next=%2Fadmin")}">${icon("log-in")} Login</a></div>`
        : `<form class="auth-form" data-admin-login novalidate>
            <label class="auth-field"><span>Admin password</span><div class="auth-input pw"><input name="password" type="password" placeholder="config.js → adminPassword" required autocomplete="current-password"><button type="button" class="pw-toggle" data-action="toggle-password">${icon("eye")}</button></div></label>
            <div class="auth-error" role="alert" hidden></div>
            <button type="submit" class="btn btn-red btn-lg">${icon("log-in")} Admin Panel kholein</button>
          </form>`}
      <p class="auth-foot"><a class="auth-link" href="${href("/")}">← Home</a></p>
    </div></div></div>`,
    mount(root) {
      const form = root.querySelector("[data-admin-login]");
      if (!form) return;
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const err = form.querySelector(".auth-error");
        try {
          const u = await backend.auth.adminLogin(form.elements.namedItem("password").value);
          state.user = u;
          toast("Khush aamdeed, Admin!");
          navigate("/admin");
        } catch (ex) {
          err.textContent = ex.message;
          err.hidden = false;
        }
      });
    },
  };
}

/* ---------------------------------------------------------------------------
   Panes
   --------------------------------------------------------------------------- */
async function mountAdmin(root, tab) {
  const pane = root.querySelector("[data-pane]");
  const statsEl = root.querySelector("[data-stats]");
  const draw = { payments: drawPayments, access: drawAccess, users: drawUsers, questions: drawQuestions, data: drawData }[tab];
  const refresh = async () => {
    try {
      await draw(pane, refresh);
    } catch (e) {
      pane.innerHTML = emptyState("⚠️", "Load nahi hua", e.message);
    }
  };
  // stats
  try {
    const [pending, grants, users] = await Promise.all([backend.payments.list("pending"), backend.courses.grants(), backend.users.list()]);
    statsEl.innerHTML = [[users.length, "👥 Users"], [pending.length, "💳 Payments baaqi", pending.length > 0], [grants.length, "🎓 Course access"], [state.videos.length, "Videos"]]
      .map(([n, l, hi]) => `<div class="card admin-stat${hi ? " highlight" : ""}"><b>${n}</b><span>${l}</span></div>`).join("");
  } catch {
    statsEl.innerHTML = "";
  }
  await refresh();
}

async function drawPayments(pane, refresh) {
  const show = pane.dataset.show || "pending";
  const list = await backend.payments.list(show === "all" ? "all" : "pending");
  pane.innerHTML = `<div class="admin-panel-head"><h2>💳 Payment requests (${list.length})</h2>
      <div class="pills"><button type="button" class="pill${show === "pending" ? " active" : ""}" data-show="pending">Tasdeeq baaqi</button><button type="button" class="pill${show === "all" ? " active" : ""}" data-show="all">Sab</button></div></div>
    <div class="admin-users">${list.length ? list.map((p) => `<div class="card admin-user${p.status === "pending" ? " pending" : ""}">
      <div class="admin-user-info"><b>${esc(p.name || "")} <span class="muted">(${esc(p.email || "")})</span> → ${esc(courseName(p.course))}</b>
        <span>Rs ${Number(p.amount || 0).toLocaleString("en-US")} • Easypaisa se: <b>${esc(p.sender_number || "")}</b> • TID: <b>${esc(p.tid || "")}</b>${p.note ? ` • "${esc(p.note)}"` : ""}</span>
        <small>${fmtDate(p.created_at)} • ${p.status === "pending" ? '<span class="tag tag-red">Tasdeeq baaqi</span>' : p.status === "approved" ? '<span class="tag tag-green">Manzoor ✓</span>' : '<span class="tag">Reject</span>'} — pehle apne Easypaisa app mein check karein ke raqam aayi hai.</small></div>
      ${p.status === "pending" ? `<div class="admin-user-actions"><button type="button" class="btn btn-navy btn-sm" data-review="${esc(p.id)}" data-ok="1">✅ Approve — course kholein</button><button type="button" class="btn btn-soft btn-sm" data-review="${esc(p.id)}" data-ok="0">✖ Reject</button></div>` : ""}
    </div>`).join("") : `<p class="muted small">Koi payment request nahi. User payment page par "Maine pay kar diya" form bharta hai to yahan aati hai.</p>`}</div>`;
  pane.onclick = async (e) => {
    const s = e.target.closest("[data-show]");
    if (s) { pane.dataset.show = s.dataset.show; return refresh(); }
    const r = e.target.closest("[data-review]");
    if (!r) return;
    if (r.dataset.ok === "0" && !confirm("Yeh payment reject karein?")) return;
    r.disabled = true;
    try {
      await backend.payments.review(r.dataset.review, r.dataset.ok === "1");
      toast(r.dataset.ok === "1" ? "✅ Payment manzoor — course khul gaya" : "Payment reject kar di gayi");
      refresh();
    } catch (ex) { toast(`❌ ${ex.message}`); r.disabled = false; }
  };
}

async function drawAccess(pane, refresh) {
  const grants = await backend.courses.grants();
  pane.innerHTML = `<h2>🎓 Course access</h2>
    <form class="admin-grant mt-6" data-grant>
      <input class="input" type="email" name="email" placeholder="User ka email (jo website par register hai)" required>
      <select class="input" name="course">${CONFIG.paidCourses.map((c) => `<option value="${esc(c.slug)}">${c.emoji} ${esc(c.name)} — ${formatPrice({ ...c, currency: CONFIG.payment.currency })}</option>`).join("")}</select>
      <button class="btn btn-red">🔓 Access dein</button>
    </form>
    <h3 class="admin-sub">Kis ke paas kaunsa course hai (${grants.length})</h3>
    <div class="admin-users">${grants.length ? grants.map((g) => `<div class="card admin-user"><div class="admin-user-info"><b>${esc(g.name || "")} <span class="muted">(${esc(g.email || g.uid || "")})</span></b><span>${esc(courseName(g.course))} • ${g.source === "payment" ? "payment se" : "admin ne diya"} • ${fmtDate(g.granted_at)}</span></div>
      <button type="button" class="btn btn-soft btn-sm" data-revoke="${esc(g.id)}">Wapas lein</button></div>`).join("") : `<p class="muted small">Abhi kisi ke paas paid course nahi.</p>`}</div>`;
  pane.querySelector("[data-grant]").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    try {
      await backend.courses.grant(f.elements.namedItem("email").value.trim().toLowerCase(), f.elements.namedItem("course").value);
      toast("✅ Course khol diya gaya");
      refresh();
    } catch (ex) { toast(`❌ ${ex.message}`); }
  });
  pane.onclick = async (e) => {
    const r = e.target.closest("[data-revoke]");
    if (!r || !confirm("Access wapas lein?")) return;
    try { await backend.courses.revoke(r.dataset.revoke); toast("Access wapas le liya"); refresh(); } catch (ex) { toast(`❌ ${ex.message}`); }
  };
}

async function drawUsers(pane) {
  const users = await backend.users.list();
  pane.innerHTML = `<h2>👥 Users (${users.length})</h2>
    <div class="admin-users mt-6">${users.length ? users.map((u) => `<div class="card admin-user"><span class="admin-user-avatar">${esc((u.name || "?").charAt(0).toUpperCase())}</span>
      <div class="admin-user-info"><b>${esc(u.name || "")}${u.admin ? ' <span class="tag tag-green">admin</span>' : ""}</b><span>${esc(u.email || "")}</span><small>Joined: ${fmtDate(u.created_at)}${u.last_login ? ` • Last login: ${fmtDate(u.last_login)}` : ""}</small></div></div>`).join("") : `<p class="muted small">Abhi koi user nahi.</p>`}</div>
    <p class="muted small mt-6">${backend.mode === "firebase" ? "Password reset / account delete: Firebase Console → Authentication → Users." : "Local mode: yeh sirf is browser ke accounts hain."}</p>`;
}

async function drawQuestions(pane, refresh) {
  const all = await backend.questions.all();
  const show = pane.dataset.show || "pending";
  const list = show === "all" ? all : all.filter((q) => !q.answer);
  pane.innerHTML = `<div class="admin-panel-head"><h2>💬 Sawalat (${list.length})</h2>
      <div class="pills"><button type="button" class="pill${show === "pending" ? " active" : ""}" data-show="pending">Jawab baaqi</button><button type="button" class="pill${show === "all" ? " active" : ""}" data-show="all">Sab</button></div></div>
    <div class="admin-section">${list.length ? list.map((q) => {
      const v = state.map.get(q.video_id);
      return `<article class="card admin-q"><a class="admin-q-video" href="${href(v && v.kind === "short" ? `/shorts?v=${q.video_id}` : `/watch/${q.video_id}`)}"><img src="https://i.ytimg.com/vi/${esc(q.video_id)}/mqdefault.jpg" alt="" loading="lazy"><span dir="auto">${esc(v ? v.clean : q.video_id)}</span></a>
        <div class="admin-q-body"><p class="qa-head"><b>${esc(q.name || "Guest")}</b> <span class="muted small">• ${timeAgo(q.created_at)}</span> ${q.answer ? '<span class="tag tag-green">Jawab diya gaya</span>' : '<span class="tag tag-red">Jawab baaqi</span>'}</p>
          <p class="qa-text" dir="auto">${esc(q.question)}</p>
          <form class="admin-answer" data-answer="${esc(q.id)}"><textarea name="answer" rows="3" dir="auto" class="input" placeholder="Jawab likhein… / جواب لکھیں">${esc(q.answer || "")}</textarea><button class="btn btn-navy">${q.answer ? "Jawab Update Karein" : "Jawab Bhejein"}</button></form>
          <button type="button" class="btn btn-soft btn-sm" data-delete="${esc(q.id)}">🗑 Delete</button></div></article>`;
    }).join("") : emptyState("✅", "Koi sawal baaqi nahi", "Jab log kisi video ke neeche sawal poochenge, woh yahan aayenge.")}</div>`;
  pane.onclick = async (e) => {
    const s = e.target.closest("[data-show]");
    if (s) { pane.dataset.show = s.dataset.show; return refresh(); }
    const d = e.target.closest("[data-delete]");
    if (d && confirm("Yeh sawal delete kar dein?")) { try { await backend.questions.remove(d.dataset.delete); refresh(); } catch (ex) { toast(`❌ ${ex.message}`); } }
  };
  pane.onsubmit = async (e) => {
    const f = e.target.closest("[data-answer]");
    if (!f) return;
    e.preventDefault();
    try { await backend.questions.answer(f.dataset.answer, f.elements.namedItem("answer").value.trim()); toast("Jawab save ho gaya ✅"); refresh(); } catch (ex) { toast(`❌ ${ex.message}`); }
  };
}

async function drawData(pane) {
  const key = localStorage.getItem("hnstv:ytkey") || CONFIG.youtubeApiKey || "";
  const cat = await backend.catalog.get().catch(() => null);
  pane.innerHTML = `<h2>📡 YouTube se data refresh</h2>
    <p class="muted small">Nayi videos, views, playlists aur paid courses ka data YouTube Data API se (browser se, koi server nahi). Ek refresh ≈ 30 units (free: 10,000/din).</p>
    <div class="card admin-panel mt-6">
      <label class="auth-field"><span>YouTube Data API key</span><div class="auth-input pw"><input type="password" data-ytkey value="${esc(key)}" placeholder="AIza…  (Google Cloud → YouTube Data API v3 → Credentials)"><button type="button" class="pw-toggle" data-action="toggle-password">${icon("eye")}</button></div>
        <p class="auth-hint">Key is browser mein save rehti hai. Hamesha ke liye: <code>js/config.js → youtubeApiKey</code></p></label>
      <div class="actions mt-6"><button type="button" class="btn btn-red" data-refresh>${icon("refresh-cw")} Abhi refresh karein</button></div>
      <p class="st-note mt-6" data-progress>${cat ? `Website par abhi: ${fmtDate(cat.updated_at)} ka data (publish kiya hua)` : `Website par abhi: data/channel.js (${fmtDate(state.generatedAt)})`}</p>
      <div data-result hidden>
        <div class="stats-3 mt-6"><div><b data-r-videos>0</b><span>Videos</span></div><div><b data-r-series>0</b><span>Series</span></div><div><b data-r-courses>0</b><span>Courses</span></div></div>
        <div data-r-courses-list class="admin-users mt-6"></div>
        <div class="actions mt-6">
          <button type="button" class="btn btn-red" data-publish>${icon("send")} ${backend.mode === "firebase" ? "Website par publish karein (sab ko dikhe)" : "Is browser par lagayein"}</button>
          <button type="button" class="btn btn-navy" data-download>${icon("download")} channel.js download (data/ folder mein rakhein)</button>
        </div>
        <p class="auth-hint mt-6">${backend.mode === "firebase" ? "Publish: visitors ko foran naya data (Firebase se). Download: website ki files mein <code>data/channel.js</code> badal dein — bina Firebase wale/ offline users ke liye." : "Local mode: sab visitors ke liye naya data lagane ke liye <code>channel.js</code> download kar ke website ke <code>data/</code> folder mein rakh dein (purani file ki jagah)."}</p>
      </div>
    </div>`;
  const prog = pane.querySelector("[data-progress]");
  let result = null;
  pane.querySelector("[data-refresh]").addEventListener("click", async (e) => {
    const k = pane.querySelector("[data-ytkey]").value.trim();
    if (!k) return toast("YouTube API key likhein");
    localStorage.setItem("hnstv:ytkey", k);
    e.target.disabled = true;
    try {
      result = await fetchCatalog(k, { onProgress: (t) => (prog.textContent = t), previous: { posts: state.posts, channel: state.channel } });
      pane.querySelector("[data-result]").hidden = false;
      pane.querySelector("[data-r-videos]").textContent = result.catalog.videos.length;
      pane.querySelector("[data-r-series]").textContent = result.catalog.series.length;
      pane.querySelector("[data-r-courses]").textContent = result.catalog.courses.length;
      pane.querySelector("[data-r-courses-list]").innerHTML = result.catalog.courses.map((c) => `<div class="card admin-user${c.status !== "ready" ? " pending" : ""}"><span class="admin-user-avatar">${c.emoji}</span><div class="admin-user-info"><b>${esc(c.name)} — ${formatPrice(c)}</b><span>${c.count} videos • playlist ${esc(c.visibility || "?")}</span><small>${c.status === "ready" ? "✅ Tayyar — publish karte hi kharidne wale dekh sakenge" : c.status === "private" ? `⚠️ ${c.hidden_count} videos YouTube par <b>Private</b> hain — YouTube Studio → video → Visibility → <b>Unlisted</b> karein` : `⚠️ ${esc(c.error || "playlist khali")}`}</small></div></div>`).join("");
    } catch (ex) {
      prog.textContent = `❌ ${ex.message}`;
    } finally {
      e.target.disabled = false;
    }
  });
  pane.querySelector("[data-publish]").addEventListener("click", async (e) => {
    if (!result) return;
    e.target.disabled = true;
    try {
      await backend.catalog.set(result.catalog);
      for (const [slug, videos] of Object.entries(result.courseVideos)) await backend.courses.setVideos(slug, videos);
      applyCatalog(result.catalog);
      toast(backend.mode === "firebase" ? "✅ Publish ho gaya — sab visitors ko naya data" : "✅ Is browser par naya data lag gaya");
      prog.textContent = `✅ Publish: ${fmtDate(new Date().toISOString())}`;
    } catch (ex) {
      toast(`❌ ${ex.message}`);
    } finally {
      e.target.disabled = false;
    }
  });
  pane.querySelector("[data-download]").addEventListener("click", () => {
    if (!result) return;
    const blob = new Blob([channelJsText(result.catalog)], { type: "application/javascript" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "channel.js";
    a.click();
    toast("📥 channel.js — website ke data/ folder mein purani file ki jagah rakh dein");
  });
}
