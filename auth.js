/* =============================================================================
   auth.js — 🔐 Login / Sign Up / Logout / Forgot Password (pages + header UI)
   -----------------------------------------------------------------------------
   Accounts backend.js sambhalta hai: Firebase (config.js mein set ho) = asli cloud accounts,
   warna local mode = sirf is device par (aazmane ke liye).
   Protected sections (login ke baghair nahi khulte): Videos · Shorts · Series · Live TV · Watch
   ============================================================================= */
import { icon } from "./icons.js";
import { SITE, state, esc, href, navigate, toast } from "./core.js";
import { backend, validEmail } from "./backend.js";

export const PROTECTED = { videos: "Videos", shorts: "Shorts", series: "Playlists (Series)", live: "Live TV", watch: "Video" };

const listeners = new Set();
export const onAuthChange = (fn) => (listeners.add(fn), () => listeners.delete(fn));
const emit = () => listeners.forEach((fn) => fn(state.user));

export const isLoggedIn = () => !!state.user;
export const currentUser = () => state.user;

export function setUser(user) {
  state.user = user || null;
  emit();
}

/** Login ke baad kahan jana hai — sirf apni website ke andar (open redirect se bachao) */
export function safeNext(value) {
  const v = String(value || "").trim();
  return v.startsWith("/") && !v.startsWith("//") && !/[\\\s]/.test(v) ? v : "/";
}

export const sectionOf = (path) => PROTECTED[String(path || "").split("?")[0].split("/")[1] || ""] || "";

/** Guest ko login page par bhejein — login ke baad wapas wahin aa jayega */
export function requireLogin(next) {
  navigate(`/login?next=${encodeURIComponent(safeNext(next))}`);
}

/* =============================================================================
   VALIDATION (dono modes mein — server dobara bhi check karta hai)
   ============================================================================= */

export function passwordError(password, confirm, email = "") {
  if (password.length < 8) return "Password kam az kam 8 huroof ka hona chahiye";
  if (password.length > 128) return "Password 128 huroof se chhota rakhein";
  if (email && password.toLowerCase() === email.toLowerCase()) return "Password email jaisa nahi ho sakta";
  if (confirm !== undefined && password !== confirm) return "Dono password aik jaise nahi hain";
  return "";
}


/** Website shuru hote waqt — backend (Firebase/local) se current user, aur badlav sunte raho */
export async function initAuth() {
  await backend.ready;
  state.user = backend.auth.current();
  backend.auth.onChange((u) => {
    const was = state.user ? `${state.user.id}:${state.user.admin ? 1 : 0}` : "";
    state.user = u;
    if ((u ? `${u.id}:${u.admin ? 1 : 0}` : "") !== was) emit();
  });
  emit();
}

export async function logout() {
  try {
    await backend.auth.logout();
  } catch {
    /* phir bhi local state saaf */
  }
  setUser(null);
  toast("Aap logout ho gaye — phir milenge!");
}

/* =============================================================================
   PAGES — Login · Sign Up · Forgot Password · Reset Password
   ============================================================================= */
const PROMO = [
  ["video", "Saari videos, shorts aur mukammal series"],
  ["radio", "Live Islamic Q&A aur bayanat"],
  ["message-circle", "Har video ke neeche apna sawal poochein"],
  ["shield-check", "Bilkul free — koi fees nahi"],
];

function field({ label, name, type = "text", placeholder = "", autocomplete = "", hint = "", value = "" }) {
  const pw = type === "password";
  return `<label class="auth-field">
    <span>${esc(label)}</span>
    <div class="auth-input${pw ? " pw" : ""}">
      <input name="${name}" type="${type}" placeholder="${esc(placeholder)}" ${autocomplete ? `autocomplete="${autocomplete}"` : ""} ${value ? `value="${esc(value)}"` : ""} ${type === "email" ? 'inputmode="email" autocapitalize="off" spellcheck="false"' : ""} required>
      ${pw ? `<button type="button" class="pw-toggle" data-action="toggle-password" aria-label="Password dikhayein / chhupayein">${icon("eye")}</button>` : ""}
    </div>
    ${hint ? `<p class="auth-hint">${esc(hint)}</p>` : ""}
  </label>`;
}

function shell({ title, subtitle, notice = "", form, foot = "", icon: ic = "log-in" }) {
  const preview = "";
  return `<div class="auth-page">
    <aside class="auth-promo pattern">
      ${state.images.logo ? `<img class="auth-promo-logo" src="${esc(state.images.logo)}" alt="HNS TV" referrerpolicy="no-referrer">` : ""}
      <h2>HNS TV family ka <span class="text-gradient">hissa banein</span></h2>
      <p class="urdu" dir="rtl">${SITE.motto}</p>
      <ul>${PROMO.map(([i, t]) => `<li>${icon(i)}<span>${esc(t)}</span></li>`).join("")}</ul>
    </aside>
    <div class="auth-main">
      <div class="card auth-card">
        <div class="auth-head">
          <span class="auth-head-icon">${icon(ic)}</span>
          <h1>${title}</h1>
          <p>${subtitle}</p>
        </div>
        ${notice}
        ${form}
        ${foot}
        ${preview}
      </div>
    </div>
  </div>`;
}

const lockNotice = (next) => {
  const section = sectionOf(next);
  return section
    ? `<div class="auth-notice">${icon("lock")}<span><b>${esc(section)}</b> dekhne ke liye pehle login karein ya free account banayein.</span></div>`
    : "";
};

const alreadyIn = (next) => ({
  title: "Aap login hain ┃ HNS TV",
  html: shell({
    icon: "circle-check",
    title: "Aap pehle se login hain",
    subtitle: `${esc(state.user.name)} (${esc(state.user.email)})`,
    form: `<div class="auth-form"><a class="btn btn-red btn-lg" href="${href(safeNext(next))}">Jari rakhein ${icon("arrow-right")}</a><button type="button" class="btn btn-soft btn-lg" data-action="logout">${icon("log-out")} Logout</button></div>`,
  }),
});

/** Form submit ka mushtarka code: validate → button band → backend → error/success */
function bindForm(root, { validate, submit, done }) {
  const form = root.querySelector("form.auth-form");
  if (!form) return;
  const errorBox = form.querySelector(".auth-error");
  const button = form.querySelector("button[type=submit]");
  const label = button.innerHTML;
  const showError = (msg) => {
    errorBox.textContent = msg;
    errorBox.hidden = !msg;
  };
  form.addEventListener("input", () => showError(""));
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    for (const k of Object.keys(data)) if (k !== "password" && k !== "confirm") data[k] = String(data[k]).trim();
    if (data.email) data.email = data.email.toLowerCase();
    const err = validate ? validate(data) : "";
    if (err) return showError(err);
    button.disabled = true;
    button.innerHTML = `<span class="auth-spinner"></span> Thehrein…`;
    try {
      const res = await submit(data);
      done(res, data);
    } catch (ex) {
      showError(ex.message || "Kuch ghalat ho gaya");
      button.disabled = false;
      button.innerHTML = label;
    }
  });
}

/* ---------------- LOGIN ---------------- */
export function loginPage(query) {
  const next = safeNext(query.get("next"));
  if (isLoggedIn()) return alreadyIn(next);
  const html = shell({
    icon: "log-in",
    title: "Login",
    subtitle: "Apne HNS TV account mein dakhil hon",
    notice: lockNotice(next),
    form: `<form class="auth-form" novalidate>
      ${field({ label: "Email Address", name: "email", type: "email", placeholder: "aap@example.com", autocomplete: "email" })}
      ${field({ label: "Password", name: "password", type: "password", placeholder: "Aap ka password", autocomplete: "current-password" })}
      <div class="auth-row"><a class="auth-link" href="${href("/forgot-password")}">Password bhool gaye?</a></div>
      <div class="auth-error" role="alert" hidden></div>
      <button type="submit" class="btn btn-red btn-lg">${icon("log-in")} Login</button>
    </form>`,
    foot: `<p class="auth-foot">Account nahi hai? <a class="auth-link" href="${href(`/signup?next=${encodeURIComponent(next)}`)}">Free account banayein</a></p>`,
  });
  return {
    title: "Login ┃ HNS TV",
    html,
    mount(root) {
      bindForm(root, {
        validate: (d) => (!validEmail(d.email) ? "Sahi email address likhein" : !d.password ? "Password likhein" : ""),
        submit: (d) => backend.auth.login({ email: d.email, password: d.password }),
        done: (user) => {
          setUser(user);
          toast(`Khush aamdeed, ${user.name}!`);
          navigate(next);
        },
      });
    },
  };
}

/* ---------------- SIGN UP ---------------- */
export function signupPage(query) {
  const next = safeNext(query.get("next"));
  if (isLoggedIn()) return alreadyIn(next);
  const html = shell({
    icon: "user-plus",
    title: "Create Account",
    subtitle: "Free account banayein — saari videos, shorts, series aur live TV",
    notice: lockNotice(next),
    form: `<form class="auth-form" novalidate>
      ${field({ label: "Full Name", name: "name", placeholder: "Aap ka poora naam", autocomplete: "name" })}
      ${field({ label: "Email Address", name: "email", type: "email", placeholder: "aap@example.com", autocomplete: "email" })}
      ${field({ label: "Password", name: "password", type: "password", placeholder: "Kam az kam 8 huroof", autocomplete: "new-password", hint: "Kam az kam 8 huroof — huroof aur numbers mila kar rakhein" })}
      ${field({ label: "Confirm Password", name: "confirm", type: "password", placeholder: "Wahi password dobara", autocomplete: "new-password" })}
      <div class="auth-error" role="alert" hidden></div>
      <button type="submit" class="btn btn-red btn-lg">${icon("user-plus")} Create Account</button>
      <p class="auth-terms">Account bana kar aap HNS TV ki rehnuma hidayaat se ittefaq karte hain. Aap ki maloomat kisi se share nahi ki jati.</p>
    </form>`,
    foot: `<p class="auth-foot">Pehle se account hai? <a class="auth-link" href="${href(`/login?next=${encodeURIComponent(next)}`)}">Login karein</a></p>`,
  });
  return {
    title: "Create Account ┃ HNS TV",
    html,
    mount(root) {
      bindForm(root, {
        validate: (d) =>
          d.name.length < 2 || d.name.length > 60 ? "Poora naam likhein (2 se 60 huroof)"
            : !validEmail(d.email) ? "Sahi email address likhein"
              : passwordError(d.password, d.confirm, d.email),
        submit: (d) => backend.auth.signup({ name: d.name, email: d.email, password: d.password }),
        done: (user) => {
          setUser(user);
          toast("Account ban gaya — khush aamdeed! ✅");
          navigate(next);
        },
      });
    },
  };
}

/* ---------------- FORGOT PASSWORD ---------------- */
export function forgotPage() {
  const html = shell({
    icon: "key-round",
    title: "Forgot Password",
    subtitle: "Apna email likhein — hum password reset ka tareeqa bhejenge",
    form: `<form class="auth-form" novalidate>
      ${field({ label: "Email Address", name: "email", type: "email", placeholder: "aap@example.com", autocomplete: "email" })}
      <div class="auth-error" role="alert" hidden></div>
      <button type="submit" class="btn btn-red btn-lg">${icon("mail")} Reset Link Bhejein</button>
    </form>
    <div class="auth-result" hidden></div>`,
    foot: `<p class="auth-foot"><a class="auth-link" href="${href("/login")}">← Login par wapas</a></p>`,
  });
  return {
    title: "Forgot Password ┃ HNS TV",
    html,
    mount(root) {
      const result = root.querySelector(".auth-result");
      bindForm(root, {
        validate: (d) => (!validEmail(d.email) ? "Sahi email address likhein" : ""),
        submit: (d) => backend.auth.forgot(d.email),
        done: (res, d) => {
          root.querySelector("form.auth-form").hidden = true;
          result.hidden = false;
          if (res.via === "local") {
            result.innerHTML = res.demo
              ? `<div class="auth-ok">✅ Account mil gaya — neeche naya password rakh lein.</div>
                 <form class="auth-form" novalidate data-demo-reset>
                   ${field({ label: "Email Address", name: "email", type: "email", value: d.email, autocomplete: "email" })}
                   ${field({ label: "Naya Password", name: "password", type: "password", placeholder: "Kam az kam 8 huroof", autocomplete: "new-password" })}
                   ${field({ label: "Confirm Password", name: "confirm", type: "password", placeholder: "Wahi password dobara", autocomplete: "new-password" })}
                   <div class="auth-error" role="alert" hidden></div>
                   <button type="submit" class="btn btn-red btn-lg">${icon("key-round")} Password Set Karein</button>
                 </form>`
              : `<div class="auth-notice">${icon("circle-alert")}<span>${esc(res.message)} <a class="auth-link" href="${href("/signup")}">Naya account banayein</a></span></div>`;
            if (res.demo) {
              bindForm(result, {
                validate: (x) => (!validEmail(x.email) ? "Sahi email address likhein" : passwordError(x.password, x.confirm, x.email)),
                submit: (x) => backend.auth.resetLocal(x.email, x.password),
                done: (user) => {
                  setUser(user);
                  toast("Naya password set ho gaya ✅");
                  navigate("/");
                },
              });
            }
          } else {
            result.innerHTML = `<div class="auth-ok">${icon("mail")} ${esc(res.message)}</div><p class="auth-hint">Link ${res.via === "email" ? "60 minute" : "mehdood waqt"} tak chalta hai. Email na aaye to spam folder dekhein ya HNS TV se raabta karein.</p>`;
          }
        },
      });
    },
  };
}

/* ---------------- RESET PASSWORD (link se) ---------------- */
export function resetPage() {
  // Firebase apna reset page deta hai (email ke link se); yahan sirf rehnumai
  return {
    title: "Reset Password ┃ HNS TV",
    html: shell({
      icon: "key-round",
      title: "Password reset",
      subtitle: "Reset ka link aap ke email par aata hai — us link se naya password rakhein.",
      form: `<div class="auth-form"><a class="btn btn-red btn-lg" href="${href("/forgot-password")}">${icon("mail")} Reset link mangwayein</a></div>`,
      foot: `<p class="auth-foot"><a class="auth-link" href="${href("/login")}">← Login par wapas</a></p>`,
    }),
  };
}

/* =============================================================================
   HEADER / MENU UI — Login button ya user ka avatar + Logout, aur 🔒 nishan
   ============================================================================= */
const initialOf = (name) => (String(name || "?").trim().charAt(0) || "?").toUpperCase();

export function updateAuthUI() {
  const u = state.user;
  const slot = document.getElementById("auth-slot");
  if (slot) {
    slot.innerHTML = u
      ? `<button type="button" class="auth-avatar" data-action="auth-menu" aria-haspopup="true" aria-expanded="false" title="${esc(u.name)}">${esc(initialOf(u.name))}</button>
         <div class="card auth-menu" id="auth-menu" hidden>
           <p class="auth-menu-name">${esc(u.name)}</p>
           <p class="auth-menu-email">${esc(u.email)}</p>
           <a href="${href("/my-list")}">${icon("bookmark")} Meri List</a>
           <button type="button" data-action="logout">${icon("log-out")} Logout</button>
         </div>`
      : `<a href="${href("/login")}" class="btn btn-outline auth-login">${icon("log-in")} Login</a>`;
  }
  const drawer = document.getElementById("drawer-auth");
  if (drawer) {
    drawer.innerHTML = u
      ? `<div class="drawer-user">
           <span class="auth-avatar">${esc(initialOf(u.name))}</span>
           <div><b>${esc(u.name)}</b><span>${esc(u.email)}</span></div>
           <button type="button" class="btn btn-ghost btn-sm" data-action="logout">${icon("log-out")} Logout</button>
         </div>`
      : `<div class="drawer-guest">
           <a class="btn btn-red" href="${href("/login")}">${icon("log-in")} Login</a>
           <a class="btn btn-ghost" href="${href("/signup")}">${icon("user-plus")} Sign Up</a>
         </div>`;
  }
  // Protected sections par 🔒 (sirf guest ke liye)
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const locked = !u && !!PROTECTED[(a.dataset.nav || "").split("/")[1] || ""];
    const lock = a.querySelector(".nav-lock");
    if (locked && !lock) a.insertAdjacentHTML("beforeend", `<span class="nav-lock" aria-label="Login zaroori">${icon("lock")}</span>`);
    if (!locked && lock) lock.remove();
  });
  document.body.classList.toggle("logged-in", !!u);
}

export function closeAuthMenu() {
  const m = document.getElementById("auth-menu");
  if (m && !m.hidden) {
    m.hidden = true;
    const b = document.querySelector('[data-action="auth-menu"]');
    if (b) b.setAttribute("aria-expanded", "false");
  }
}

export function toggleAuthMenu() {
  const m = document.getElementById("auth-menu");
  if (!m) return;
  m.hidden = !m.hidden;
  const b = document.querySelector('[data-action="auth-menu"]');
  if (b) b.setAttribute("aria-expanded", String(!m.hidden));
}

/** Password dikhane/chhupane wala aankh ka button */
export function togglePassword(btn) {
  const input = btn.parentElement.querySelector("input");
  if (!input) return;
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  btn.innerHTML = icon(show ? "eye-off" : "eye");
  input.focus();
}
