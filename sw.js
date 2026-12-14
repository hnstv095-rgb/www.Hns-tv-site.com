/* =============================================================================
   sw.js — Service Worker: website ko mobile par "App" banata hai
   • Install ke baad website ka dhancha (HTML / CSS / JS) mobile mein save rehta hai
   • Internet na ho tab bhi app khul jati hai (videos ke liye internet zaroori hai)
   • YouTube videos, thumbnails aur fonts hamesha seedha internet se aate hain
   Naya version upload karein to CACHE ka number badal dein (v1 → v2).
   ============================================================================= */
const CACHE = "hnstv-web-v2";
const CORE = [
  "./",
  "index.html",
  "css/style.css",
  "js/config.js",
  "js/app.js",
  "js/core.js",
  "js/backend.js",
  "js/components.js",
  "js/pages.js",
  "js/auth.js",
  "js/courses.js",
  "js/admin.js",
  "js/youtube-api.js",
  "js/code.js",
  "js/zip.js",
  "js/icons.js",
  "data/channel.js",
  "images/hero.jpg",
  "icons/icon-192.png",
  "icons/icon-512.png",
];

const SCOPE = new URL(self.registration.scope);
const HOME = SCOPE.href;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => Promise.all(CORE.map((url) => cache.add(new Request(url, { cache: "reload" })).catch(() => null))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("hnstv-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const save = (key, res) => {
  if (res && res.ok) {
    const copy = res.clone();
    caches.open(CACHE).then((cache) => cache.put(key, copy));
  }
  return res;
};

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== SCOPE.origin) return; // YouTube, Google fonts, thumbnails → seedha internet
  const path = `/${url.pathname.slice(SCOPE.pathname.length)}`;

  // Pages: pehle internet, na mile to save kiya hua Home page (JavaScript sahi page bana deta hai)
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => (url.href.split(/[?#]/)[0] === HOME ? save(HOME, res) : res))
        .catch(() => caches.match(req).then((hit) => hit || caches.match(HOME))),
    );
    return;
  }

  // CSS / JavaScript: pehle internet (taaza code), na mile to save ki hui copy
  if (/\.(js|css)$/.test(url.pathname)) {
    event.respondWith(fetch(req).then((res) => save(req, res)).catch(() => caches.match(req)));
    return;
  }

  // Tasveerein / icons: pehle save ki hui copy (tez), warna internet
  event.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => save(req, res))));
});
