/* =============================================================================
   backend.js — ☁️ accounts, sawal/jawab, payments, course access, data (catalog)
   -----------------------------------------------------------------------------
   Do "providers" — dono pure JavaScript, koi apna server nahi:
     • firebase : config.js mein `firebase: {…}` ho → asli accounts (email/password), Firestore
                  database, password-reset email, admin manzoori — sab devices par.
     • local    : Firebase na ho → sab kuch isi device ke browser storage mein (sirf aazmane ke liye).
   Baqi code sirf `backend.auth.*`, `backend.questions.*` … call karta hai — use farq nahi parta.
   ============================================================================= */
import { CONFIG } from "./config.js";

const FB_VERSION = "10.14.1";
const fbUrl = (m) => `https://www.gstatic.com/firebasejs/${FB_VERSION}/firebase-${m}.js`;
export const isAdminEmail = (email) => !!email && CONFIG.adminEmails.map((e) => e.toLowerCase()).includes(String(email).toLowerCase());
const nowIso = () => new Date().toISOString();
const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/* ---------------------------------------------------------------------------
   localStorage helpers
   --------------------------------------------------------------------------- */
const ls = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* private mode */
    }
  },
};
const b64 = (bytes) => btoa(String.fromCharCode(...bytes));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function pbkdf2(password, saltB64, rounds = 120000) {
  if (!(globalThis.crypto && crypto.subtle)) throw new Error("Is browser mein secure login nahi chal sakta (https zaroori hai)");
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: unb64(saltB64), iterations: rounds }, key, 256);
  return b64(new Uint8Array(bits));
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ===========================================================================
   LOCAL PROVIDER — sab kuch is device par
   =========================================================================== */
const K = { users: "hnstv:users", session: "hnstv:session", questions: "hnstv:questions", payments: "hnstv:payments", grants: "hnstv:grants", courses: "hnstv:course-videos", catalog: "hnstv:catalog", admin: "hnstv:admin" };
const pubUser = (u) => (u ? { id: u.id, name: u.name, email: u.email, created_at: u.created_at, admin: isAdminEmail(u.email) || !!u.admin } : null);

function localProvider() {
  const listeners = new Set();
  let current = null;
  const users = () => ls.get(K.users, []);
  const emit = () => listeners.forEach((fn) => fn(current));
  const session = ls.get(K.session, null);
  if (session) current = pubUser(users().find((u) => u.id === session.uid)) || null;
  if (session && session.admin && current) current.admin = true;

  const requireUser = () => {
    if (!current) throw new Error("Pehle login karein");
    return current;
  };
  const requireAdmin = () => {
    if (!current || !current.admin) throw new Error("Sirf admin");
  };

  return {
    mode: "local",
    ready: Promise.resolve(),
    auth: {
      current: () => current,
      onChange: (fn) => (listeners.add(fn), () => listeners.delete(fn)),
      async signup({ name, email, password }) {
        const list = users();
        if (list.some((u) => u.email === email)) throw new Error("Yeh email pehle se registered hai — Login karein");
        const salt = b64(crypto.getRandomValues(new Uint8Array(16)));
        const u = { id: uid(), name, email, salt, hash: await pbkdf2(password, salt), created_at: nowIso() };
        ls.set(K.users, [...list, u]);
        ls.set(K.session, { uid: u.id });
        current = pubUser(u);
        emit();
        return current;
      },
      async login({ email, password }) {
        const u = users().find((x) => x.email === email);
        const ok = u && (await pbkdf2(password, u.salt)) === u.hash;
        if (!ok) {
          await wait(400);
          throw new Error("Email ya password ghalat hai");
        }
        ls.set(K.session, { uid: u.id });
        current = pubUser(u);
        emit();
        return current;
      },
      async logout() {
        ls.set(K.session, null);
        current = null;
        emit();
      },
      async forgot(email) {
        const exists = users().some((u) => u.email === email);
        return { via: "local", demo: exists, message: exists ? "" : "Is email ka koi account is device par nahi mila." };
      },
      async resetLocal(email, password) {
        const list = users();
        const u = list.find((x) => x.email === email);
        if (!u) throw new Error("Account nahi mila");
        u.salt = b64(crypto.getRandomValues(new Uint8Array(16)));
        u.hash = await pbkdf2(password, u.salt);
        ls.set(K.users, list);
        ls.set(K.session, { uid: u.id });
        current = pubUser(u);
        emit();
        return current;
      },
      /** Local mode: admin password se admin ban jayein (config.adminPassword) */
      async adminLogin(password) {
        if (password !== CONFIG.adminPassword) {
          await wait(500);
          throw new Error("Admin password ghalat hai");
        }
        if (!current) current = { id: "admin", name: "Admin", email: CONFIG.adminEmails[0] || "admin", created_at: nowIso(), admin: true };
        else current.admin = true;
        ls.set(K.session, { uid: current.id, admin: true });
        emit();
        return current;
      },
    },
    questions: {
      async list(videoId) {
        return ls.get(K.questions, []).filter((q) => q.video_id === videoId).sort((a, b) => b.created_at.localeCompare(a.created_at));
      },
      async add(videoId, question) {
        const u = requireUser();
        const q = { id: uid(), video_id: videoId, uid: u.id, name: u.name, question, answer: "", created_at: nowIso(), answered_at: null };
        ls.set(K.questions, [q, ...ls.get(K.questions, [])]);
        return q;
      },
      async all() {
        requireAdmin();
        return ls.get(K.questions, []).sort((a, b) => b.created_at.localeCompare(a.created_at));
      },
      async answer(id, answer) {
        requireAdmin();
        ls.set(K.questions, ls.get(K.questions, []).map((q) => (q.id === id ? { ...q, answer, answered_at: answer ? nowIso() : null } : q)));
      },
      async remove(id) {
        requireAdmin();
        ls.set(K.questions, ls.get(K.questions, []).filter((q) => q.id !== id));
      },
    },
    payments: {
      async submit({ course, amount, sender_number, tid, note }) {
        const u = requireUser();
        const all = ls.get(K.payments, []);
        if (all.some((p) => p.tid === tid && p.status !== "rejected")) throw new Error("Yeh Transaction ID pehle se darj hai — admin tasdeeq kar raha hai");
        const p = { id: uid(), uid: u.id, name: u.name, email: u.email, course, amount, sender_number, tid, note, status: "pending", created_at: nowIso(), reviewed_at: null };
        ls.set(K.payments, [p, ...all]);
        return p;
      },
      async mine() {
        const u = current;
        return u ? ls.get(K.payments, []).filter((p) => p.uid === u.id) : [];
      },
      async list(status = "pending") {
        requireAdmin();
        return ls.get(K.payments, []).filter((p) => status === "all" || p.status === status);
      },
      async review(id, approve) {
        requireAdmin();
        const all = ls.get(K.payments, []);
        const p = all.find((x) => x.id === id);
        if (!p) throw new Error("Payment nahi mili");
        p.status = approve ? "approved" : "rejected";
        p.reviewed_at = nowIso();
        ls.set(K.payments, all);
        if (approve) await this.grantUid(p.uid, p.course, "payment", p.email, p.name);
      },
      async grantUid(userId, course, source, email = "", name = "") {
        const grants = ls.get(K.grants, []).filter((g) => !(g.uid === userId && g.course === course));
        grants.push({ id: uid(), uid: userId, email, name, course, source, granted_at: nowIso() });
        ls.set(K.grants, grants);
      },
    },
    courses: {
      async owned() {
        const u = current;
        if (!u) return [];
        return ls.get(K.grants, []).filter((g) => g.uid === u.id || (g.email && g.email === u.email)).map((g) => g.course);
      },
      async videos(slug) {
        const owned = await this.owned();
        if (!owned.includes(slug) && !(current && current.admin)) throw new Error("Yeh course aap ke paas nahi hai");
        return ls.get(K.courses, {})[slug] || [];
      },
      async setVideos(slug, videos) {
        requireAdmin();
        ls.set(K.courses, { ...ls.get(K.courses, {}), [slug]: videos });
      },
      async grants() {
        requireAdmin();
        return ls.get(K.grants, []);
      },
      async grant(email, course) {
        requireAdmin();
        const u = users().find((x) => x.email === email.toLowerCase());
        if (!u) throw new Error(`Is email ka user is device par nahi: ${email}`);
        await localProviderRef.payments.grantUid(u.id, course, "admin", u.email, u.name);
      },
      async revoke(id) {
        requireAdmin();
        ls.set(K.grants, ls.get(K.grants, []).filter((g) => g.id !== id));
      },
    },
    users: {
      async list() {
        requireAdmin();
        return users().map(pubUser);
      },
    },
    catalog: {
      async get() {
        return ls.get(K.catalog, null);
      },
      async set(data) {
        requireAdmin();
        ls.set(K.catalog, { data, updated_at: nowIso() });
      },
    },
  };
}
let localProviderRef = null;

/* ===========================================================================
   FIREBASE PROVIDER — cloud (free Spark plan)
   =========================================================================== */
async function firebaseProvider(cfg) {
  const [{ initializeApp }, A, F] = await Promise.all([import(fbUrl("app")), import(fbUrl("auth")), import(fbUrl("firestore"))]);
  const app = initializeApp(cfg);
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);
  const listeners = new Set();
  let current = null;
  let readyResolve;
  const ready = new Promise((r) => (readyResolve = r));
  const toUser = (fu) => (fu ? { id: fu.uid, name: fu.displayName || fu.email.split("@")[0], email: fu.email, created_at: fu.metadata?.creationTime || "", admin: isAdminEmail(fu.email) } : null);
  A.onAuthStateChanged(auth, (fu) => {
    current = toUser(fu);
    listeners.forEach((fn) => fn(current));
    readyResolve();
  });
  const requireUser = () => {
    if (!current) throw new Error("Pehle login karein");
    return current;
  };
  const requireAdmin = () => {
    if (!current || !current.admin) throw new Error("Sirf admin");
  };
  const docData = (snap) => ({ id: snap.id, ...snap.data() });
  const nice = (e) => {
    const code = (e && e.code) || "";
    const map = {
      "auth/email-already-in-use": "Yeh email pehle se registered hai — Login karein",
      "auth/invalid-credential": "Email ya password ghalat hai",
      "auth/wrong-password": "Email ya password ghalat hai",
      "auth/user-not-found": "Email ya password ghalat hai",
      "auth/weak-password": "Password kam az kam 8 huroof ka rakhein",
      "auth/too-many-requests": "Bohat zyada koshishein — thori der baad dobara try karein",
      "auth/network-request-failed": "Internet nahi — dobara koshish karein",
      "permission-denied": "Ijazat nahi (Firestore rules check karein)",
    };
    return new Error(map[code] || (e && e.message) || "Kuch ghalat ho gaya");
  };
  const wrap = (fn) => async (...args) => {
    try {
      return await fn(...args);
    } catch (e) {
      throw nice(e);
    }
  };
  const userDoc = (u) => F.setDoc(F.doc(db, "users", u.id), { name: u.name, email: u.email, created_at: u.created_at || nowIso(), last_login: nowIso() }, { merge: true });

  return {
    mode: "firebase",
    ready,
    auth: {
      current: () => current,
      onChange: (fn) => (listeners.add(fn), () => listeners.delete(fn)),
      signup: wrap(async ({ name, email, password }) => {
        const cred = await A.createUserWithEmailAndPassword(auth, email, password);
        await A.updateProfile(cred.user, { displayName: name });
        current = { ...toUser(cred.user), name };
        await userDoc(current);
        listeners.forEach((fn) => fn(current));
        return current;
      }),
      login: wrap(async ({ email, password }) => {
        const cred = await A.signInWithEmailAndPassword(auth, email, password);
        current = toUser(cred.user);
        userDoc(current).catch(() => {});
        return current;
      }),
      logout: wrap(() => A.signOut(auth)),
      forgot: wrap(async (email) => {
        await A.sendPasswordResetEmail(auth, email);
        return { via: "email", message: "Agar yeh email registered hai to password reset link email kar diya gaya hai — inbox (aur spam) check karein." };
      }),
      async adminLogin() {
        throw new Error("Firebase mode: admin email se login karein (config.js → adminEmails)");
      },
    },
    questions: {
      list: wrap(async (videoId) => {
        const snap = await F.getDocs(F.query(F.collection(db, "questions"), F.where("video_id", "==", videoId), F.limit(200)));
        return snap.docs.map(docData).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      }),
      add: wrap(async (videoId, question) => {
        const u = requireUser();
        const q = { video_id: videoId, uid: u.id, name: u.name, question, answer: "", created_at: nowIso(), answered_at: null };
        const ref = await F.addDoc(F.collection(db, "questions"), q);
        return { id: ref.id, ...q };
      }),
      all: wrap(async () => {
        requireAdmin();
        const snap = await F.getDocs(F.query(F.collection(db, "questions"), F.orderBy("created_at", "desc"), F.limit(300)));
        return snap.docs.map(docData);
      }),
      answer: wrap(async (id, answer) => {
        requireAdmin();
        await F.updateDoc(F.doc(db, "questions", id), { answer, answered_at: answer ? nowIso() : null });
      }),
      remove: wrap(async (id) => {
        requireAdmin();
        await F.deleteDoc(F.doc(db, "questions", id));
      }),
    },
    payments: {
      submit: wrap(async ({ course, amount, sender_number, tid, note }) => {
        const u = requireUser();
        const dup = await F.getDocs(F.query(F.collection(db, "payments"), F.where("tid", "==", tid), F.limit(1)));
        if (!dup.empty && dup.docs[0].data().status !== "rejected") throw new Error("Yeh Transaction ID pehle se darj hai — admin tasdeeq kar raha hai");
        const p = { uid: u.id, name: u.name, email: u.email, course, amount, sender_number, tid, note, status: "pending", created_at: nowIso(), reviewed_at: null };
        const ref = await F.addDoc(F.collection(db, "payments"), p);
        return { id: ref.id, ...p };
      }),
      mine: wrap(async () => {
        if (!current) return [];
        const snap = await F.getDocs(F.query(F.collection(db, "payments"), F.where("uid", "==", current.id), F.limit(50)));
        return snap.docs.map(docData).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      }),
      list: wrap(async (status = "pending") => {
        requireAdmin();
        const q = status === "all" ? F.query(F.collection(db, "payments"), F.limit(300)) : F.query(F.collection(db, "payments"), F.where("status", "==", status), F.limit(300));
        const snap = await F.getDocs(q);
        return snap.docs.map(docData).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      }),
      review: wrap(async (id, approve) => {
        requireAdmin();
        const ref = F.doc(db, "payments", id);
        const snap = await F.getDoc(ref);
        if (!snap.exists()) throw new Error("Payment nahi mili");
        const p = snap.data();
        await F.updateDoc(ref, { status: approve ? "approved" : "rejected", reviewed_at: nowIso() });
        if (approve) await F.setDoc(F.doc(db, "users", p.uid, "courses", p.course), { course: p.course, source: "payment", email: p.email || "", name: p.name || "", granted_at: nowIso() });
      }),
    },
    courses: {
      owned: wrap(async () => {
        if (!current) return [];
        const snap = await F.getDocs(F.collection(db, "users", current.id, "courses"));
        return snap.docs.map((d) => d.id);
      }),
      videos: wrap(async (slug) => {
        const snap = await F.getDoc(F.doc(db, "courses", slug));
        return snap.exists() ? snap.data().videos || [] : [];
      }),
      setVideos: wrap(async (slug, videos) => {
        requireAdmin();
        await F.setDoc(F.doc(db, "courses", slug), { videos, updated_at: nowIso() }, { merge: true });
      }),
      grants: wrap(async () => {
        requireAdmin();
        const snap = await F.getDocs(F.query(F.collectionGroup(db, "courses"), F.limit(500)));
        return snap.docs.filter((d) => d.ref.parent.parent && d.ref.parent.parent.parent.id === "users").map((d) => ({ id: `${d.ref.parent.parent.id}/${d.id}`, uid: d.ref.parent.parent.id, ...d.data() }));
      }),
      grant: wrap(async (email, course) => {
        requireAdmin();
        const snap = await F.getDocs(F.query(F.collection(db, "users"), F.where("email", "==", email.toLowerCase()), F.limit(1)));
        if (snap.empty) throw new Error(`Is email ka koi user nahi: ${email} — user pehle website par Sign Up kare`);
        const u = snap.docs[0];
        await F.setDoc(F.doc(db, "users", u.id, "courses", course), { course, source: "admin", email: u.data().email, name: u.data().name || "", granted_at: nowIso() });
      }),
      revoke: wrap(async (id) => {
        requireAdmin();
        const [userId, course] = id.split("/");
        await F.deleteDoc(F.doc(db, "users", userId, "courses", course));
      }),
    },
    users: {
      list: wrap(async () => {
        requireAdmin();
        const snap = await F.getDocs(F.query(F.collection(db, "users"), F.limit(500)));
        return snap.docs.map((d) => ({ id: d.id, ...d.data(), admin: isAdminEmail(d.data().email) }));
      }),
    },
    catalog: {
      get: wrap(async () => {
        const snap = await F.getDoc(F.doc(db, "catalog", "latest"));
        return snap.exists() ? snap.data() : null;
      }),
      set: wrap(async (data) => {
        requireAdmin();
        await F.setDoc(F.doc(db, "catalog", "latest"), { data: JSON.parse(JSON.stringify(data)), updated_at: nowIso() });
      }),
    },
  };
}

/* ===========================================================================
   PUBLIC API
   =========================================================================== */
let provider = null;
let starting = null;

/** Backend shuru karein — Firebase set ho to cloud, warna local. Hamesha kaam karta hai. */
export function startBackend() {
  if (starting) return starting;
  localProviderRef = localProvider();
  provider = localProviderRef;
  const cfg = CONFIG.firebase;
  const canFirebase = cfg && cfg.apiKey && cfg.projectId && /^https?:$/.test(location.protocol);
  starting = (async () => {
    if (canFirebase) {
      try {
        provider = await firebaseProvider(cfg);
        await provider.ready;
      } catch (e) {
        console.warn("Firebase shuru nahi hua — local mode:", e);
        provider = localProviderRef;
      }
    }
    return provider;
  })();
  return starting;
}

export const backend = new Proxy(
  {},
  {
    get(_, key) {
      if (!provider) startBackend();
      if (key === "mode") return provider.mode;
      if (key === "ready") return starting;
      return provider[key];
    },
  },
);

export const validEmail = (e) => EMAIL_RE.test(e || "") && String(e).length <= 120;
