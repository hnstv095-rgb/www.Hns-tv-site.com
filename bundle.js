"use strict";
(() => {
  // js/icons.js
  var ICONS = {
    "search": '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
    "menu": '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
    "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    "play": '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
    "house": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    "film": '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>',
    "clapperboard": '<path d="m12.296 3.464 3.02 3.956"/><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m6.18 5.276 3.1 3.899"/>',
    "layers": '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
    "radio": '<path d="M16.247 7.761a6 6 0 0 1 0 8.478"/><path d="M19.075 4.933a10 10 0 0 1 0 14.134"/><path d="M4.925 19.067a10 10 0 0 1 0-14.134"/><path d="M7.753 16.239a6 6 0 0 1 0-8.478"/><circle cx="12" cy="12" r="2"/>',
    "info": '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    "bookmark": '<path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/>',
    "bookmark-check": '<path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/><path d="m9 10 2 2 4-4"/>',
    "share-2": '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
    "copy": '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    "check": '<path d="M20 6 9 17l-5-5"/>',
    "circle-check": '<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "chevron-up": '<path d="m18 15-6-6-6 6"/>',
    "eye": '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    "clock": '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    "calendar": '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',
    "map-pin": '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
    "video": '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    "sparkles": '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
    "external-link": '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    "bell": '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    "message-circle": '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    "arrow-up": '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    "flame": '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>',
    "star": '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
    "mic": '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
    "globe": '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    "send": '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    "repeat": '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    "list-video": '<path d="M21 5H3"/><path d="M10 12H3"/><path d="M10 19H3"/><path d="M15 12.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z"/>',
    "lock": '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    "refresh-cw": '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    "log-out": '<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
    "user": '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
  };
  Object.assign(ICONS, {
    "smartphone": '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    "download": '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
    "share": '<path d="M12 2v13"/><path d="m16 6-4-4-4 4"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>',
    "square-plus": '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8"/><path d="M12 8v8"/>',
    "ellipsis-vertical": '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>',
    "qr-code": '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
    "wifi-off": '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',
    "zap": '<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',
    "newspaper": '<path d="M15 18h-5"/><path d="M18 14h-8"/><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"/><rect width="8" height="4" x="10" y="6" rx="1"/>',
    "thumbs-up": '<path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/><path d="M7 10v12"/>',
    "monitor-smartphone": '<path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8"/><path d="M10 19v-3.96 3.15"/><path d="M7 19h5"/><rect width="6" height="10" x="16" y="12" rx="2"/>',
    "rotate-cw": '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'
  });
  ICONS.history = '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>';
  Object.assign(ICONS, {
    "log-in": '<path d="m10 17 5-5-5-5"/><path d="M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
    "eye-off": '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
    "user-plus": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>',
    "mail": '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
    "key-round": '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
    "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    "user-round": '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    "lock-open": '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>'
  });
  ICONS.code = '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>';
  ICONS.wifi = '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>';
  ICONS["circle-alert"] = '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>';
  ICONS["trash-2"] = '<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>';
  var BRANDS = {
    youtube: '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/>',
    whatsapp: '<path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm0-21.6A11.8 11.8 0 0 0 1.8 17.9L.2 24l6.3-1.6A11.8 11.8 0 1 0 12 .2Z"/>',
    facebook: '<path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z"/>'
  };
  function icon(name, cls = "") {
    const c = cls ? `ico ${cls}` : "ico";
    if (BRANDS[name]) {
      return `<svg class="${c}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${BRANDS[name]}</svg>`;
    }
    return `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  }
  function hydrateIcons(root = document) {
    root.querySelectorAll("[data-icon]").forEach((el) => {
      el.outerHTML = icon(el.dataset.icon, el.className);
    });
  }

  // js/config.js
  var CONFIG = {
    /* ---- YouTube channel ---- */
    channel: {
      id: "UCzaQc45tPhPzy0Wp61-r5WQ",
      handle: "@HNStvIslamic",
      name: "HNS TV"
    },
    /* ---- 💳 Easypaisa (paid courses ki fees) ---- */
    payment: {
      method: "Easypaisa",
      number: "03442572441",
      // Easypaisa mobile account
      title: "HNS TV",
      // account ka naam (jaisa Easypaisa app mein likha aata hai)
      whatsapp: "923442572441",
      // screenshot bhejne ke liye WhatsApp (country code ke saath)
      currency: "Rs",
      androidPackage: "pk.com.telenor.phoenix",
      iosAppId: "1227725092"
    },
    /* ---- 💰 Paid courses (Unlisted playlists) — qeemat Rs ----
       ⚠ Playlist aur uski VIDEOS "Unlisted" hon (Private nahi) — Private video koi nahi dekh sakta. */
    paidCourses: [
      { id: "PLNVPh5w2yRf0", slug: "huroof-e-sawamit-advance", name: "Huroof e Sawamit \u2014 Advance Course", urdu: "\u062D\u0631\u0648\u0641\u0650 \u0635\u0648\u0627\u0645\u062A \u0627\u06CC\u0688\u0648\u0627\u0646\u0633 \u06A9\u0648\u0631\u0633", emoji: "\u{1F520}", price: 2250 },
      { id: "PLaxrr4sbQqxkt5MwnaXhmC3XtAxwb7KId", slug: "huroof-e-sawamit-basic", name: "Huroof-e-Sawamit \u2014 Basic Course", urdu: "\u062D\u0631\u0648\u0641\u0650 \u0635\u0648\u0627\u0645\u062A \u0628\u0646\u06CC\u0627\u062F\u06CC \u06A9\u0648\u0631\u0633", emoji: "\u{1F524}", price: 2250 }
    ],
    /* ---- 🔐 Admin ----
       Firebase mode: in emails wale accounts admin hain (payments manzoor, sawal ke jawab, data refresh) — yehi asli hifazat hai.
       Local mode (Firebase ke baghair): neeche wala password — sirf aazmane ke liye (yeh file website par sab dekh sakte hain). */
    adminEmails: ["hnstv.admin@example.com"],
    adminPassword: "hnstv123",
    /* ---- ☁️ Firebase (free) — asli accounts, sawal/jawab, payments, admin — sab devices par ----
       1) https://console.firebase.google.com → naya project → Web app add karein → "firebaseConfig" copy
       2) Authentication → Sign-in method → Email/Password ON
       3) Firestore Database banayein → Rules mein  firebase/firestore.rules  ka text paste karein (apna admin email likh kar)
       4) Neeche `firebase: { … }` mein config paste karein. Khali (null) ho to website "local mode" mein chalti hai
          (accounts sirf usi device par — sirf aazmane ke liye). */
    firebase: null,
    // firebase: { apiKey: "AIza…", authDomain: "hnstv.firebaseapp.com", projectId: "hnstv", storageBucket: "hnstv.appspot.com", messagingSenderId: "…", appId: "1:…" },
    /* ---- 📡 YouTube Data API key (free) — Admin panel se videos/playlists ka data refresh ----
       https://console.cloud.google.com → APIs & Services → Enable "YouTube Data API v3" → Credentials → API key.
       (Browser → YouTube: sirf admin ke refresh par istemal hoti hai; visitors ko nayi videos RSS se milti hain) */
    youtubeApiKey: "",
    /* ---- Website ki likhai ---- */
    site: {
      tagline: "\u0627\u0633\u0644\u0627\u0645 \u0627\u0648\u0631 \u0639\u0644\u0645 \u06A9\u06CC \u0631\u0648\u0634\u0646\u06CC \u0645\u06CC\u06BA \u0622\u067E \u06A9\u0627 \u0686\u06CC\u0646\u0644",
      motto: "\u0639\u0644\u0645 \u0631\u0648\u0634\u0646\u06CC \u06C1\u06D2\u060C \u0627\u0648\u0631 \u0631\u0648\u0634\u0646\u06CC \u06C1\u0631 \u062F\u0644 \u062A\u06A9 \u067E\u06C1\u0646\u0686\u0646\u06CC \u0686\u0627\u06C1\u06CC\u06D2",
      about: "\u06C1\u0645\u0627\u0631\u0627 \u0645\u0642\u0635\u062F \u06C1\u06D2 \u0639\u0644\u0645\u0650 \u062F\u06CC\u0646 \u0627\u0648\u0631 \u062F\u0646\u06CC\u0627\u0648\u06CC \u0639\u0644\u0645 \u06A9\u0648 \u0622\u0633\u0627\u0646 \u0627\u0648\u0631 \u0633\u0645\u062C\u06BE\u0646\u06D2 \u06A9\u06D2 \u0642\u0627\u0628\u0644 \u0627\u0646\u062F\u0627\u0632 \u0645\u06CC\u06BA \u0622\u067E \u062A\u06A9 \u067E\u06C1\u0646\u0686\u0627\u0646\u0627\u06D4 \u06C1\u0645\u0627\u0631\u0627 \u0645\u0627\u0646\u0646\u0627 \u06C1\u06D2 \u06A9\u06C1 \u0639\u0644\u0645 \u0631\u0648\u0634\u0646\u06CC \u06C1\u06D2\u060C \u0627\u0648\u0631 \u0631\u0648\u0634\u0646\u06CC \u06C1\u0631 \u062F\u0644 \u062A\u06A9 \u067E\u06C1\u0646\u0686\u0646\u06CC \u0686\u0627\u06C1\u06CC\u06D2\u06D4 \u0633\u0628\u0633\u06A9\u0631\u0627\u0626\u0628 \u06A9\u0631\u06CC\u06BA \u0627\u0648\u0631 \u0627\u0633\u0644\u0627\u0645\u06CC \u0648 \u0639\u0644\u0645\u06CC \u0633\u0641\u0631 \u0645\u06CC\u06BA \u06C1\u0645\u0627\u0631\u06D2 \u0633\u0627\u062A\u06BE \u0634\u0627\u0645\u0644 \u06C1\u0648\u06BA\u06D4",
      mission: [
        { icon: "\u{1F4D6}", urdu: "\u0627\u0633\u0644\u0627\u0645\u06CC \u062A\u0639\u0644\u06CC\u0645\u0627\u062A", roman: "Islami Taleemat" },
        { icon: "\u{1F54C}", urdu: "\u0639\u0628\u0627\u062F\u0627\u062A \u06A9\u06CC \u0648\u0636\u0627\u062D\u062A", roman: "Ibadaat ki Wazahat" },
        { icon: "\u{1F9E0}", urdu: "\u0639\u0644\u0645\u06CC \u0645\u0636\u0627\u0645\u06CC\u0646\u060C \u062A\u0627\u0631\u06CC\u062E \u0627\u0648\u0631 \u0645\u0639\u0644\u0648\u0645\u0627\u062A\u06CC \u0645\u0648\u0636\u0648\u0639\u0627\u062A", roman: "Ilmi Mazameen & Tareekh" },
        { icon: "\u{1F31F}", urdu: "\u0627\u062E\u0644\u0627\u0642\u06CC \u062A\u0631\u0628\u06CC\u062A \u0627\u0648\u0631 \u0631\u0648\u062D\u0627\u0646\u06CC \u0631\u06C1\u0646\u0645\u0627\u0626\u06CC", roman: "Akhlaqi Tarbiyat & Roohani Rehnumai" }
      ],
      scholars: [
        { name: "Mufti Muhammad Arif Naqshbandi Shazli", role: "Bayanat, Hizbul Bahr, Tasawwuf & Wazaif", search: "Arif Naqshbandi" },
        { name: "Mufti Muhammad Ali Checha", role: "Amal-e-Hubb, Mazmoon Naveesi & Podcast", search: "Ali Checha" },
        { name: "Syed Noor Zaman Naqshbandi Shazli", role: "Islahi wa Roohani Bayanat", search: "Noor Zaman" },
        { name: "Allama Syed Shah Zaman Hashmi", role: "Roohani Ijtima", search: "Shah Zaman" },
        { name: "Syed Ibrahim Hashmi Naqshbandi Shazli", role: "Muraqba & Ism-e-Zat", search: "Ibrahim Hashmi" }
      ],
      features: [
        "Islamic Videos, Bayanat & Shorts \u2014 Bilkul FREE",
        "Hizbul Bahr, Kashf, Istikhara jaisi Mukammal Series",
        "Mufti Muhammad Arif Naqshbandi Shazli ke Bayanat",
        "Tasawwuf, Zikr, Wazaif aur Roohani Rehnumai",
        "Live Q&A \u2014 Aap ke Sawalat, Hamare Jawabat",
        "Students ke liye Urdu Mazmoon Naveesi Lectures",
        "24/7 Available \u2014 Har Ghar, Har Mobile par"
      ]
    },
    /* ---- Mauzuaat (topics) — title mein yeh alfaaz hon to video us topic mein ---- */
    topics: [
      { slug: "hizbul-bahr", name: "Hizbul Bahr", urdu: "\u062D\u0632\u0628 \u0627\u0644\u0628\u062D\u0631", emoji: "\u{1F30A}", pattern: "hizb|\u062D\u0632\u0628" },
      { slug: "kashf", name: "Kashf & Muraqba", urdu: "\u06A9\u0634\u0641", emoji: "\u{1F441}\uFE0F", pattern: "kashf|\u06A9\u0634\u0641|mukashfa|muraqba|istidraj|\u0628\u0627\u0637\u0646\u06CC|levels" },
      { slug: "zikr", name: "Zikr & Azkar", urdu: "\u0630\u06A9\u0631", emoji: "\u{1F4FF}", pattern: "azkar|zikr|zikar|\u0630\u06A9\u0631|latifa|lataif" },
      { slug: "tasawwuf", name: "Tasawwuf", urdu: "\u062A\u0635\u0648\u0641", emoji: "\u{1F54A}\uFE0F", pattern: "tasawwuf|sheikh|shaikh|baiyat|nisbat|tajalli|tadalli|wilayat|ijazat|\u062A\u0635\u0648\u0631|sufism|mentor|karamat|\u06A9\u0631\u0627\u0645\u062A|\u0645\u0639\u062C\u0632\u06C1" },
      { slug: "wazaif", name: "Wazaif & Amliyat", urdu: "\u0648\u0638\u0627\u0626\u0641", emoji: "\u{1F932}", pattern: "wazifa|wazaif|\\bamal|amliyat|\\bnaqsh\\b|mujarrab|\u0645\u062C\u0631\u0628\u0627\u062A|\u0648\u0638\u06CC\u0641\u06C1|\u0639\u0645\u0644|rizq|\u0631\u0632\u0642|\\bdua\\b|jado|hubb?\\b" },
      { slug: "istikhara", name: "Istikhara", urdu: "\u0627\u0633\u062A\u062E\u0627\u0631\u06C1", emoji: "\u{1F9ED}", pattern: "istikhara|\u0627\u0633\u062A\u062E\u0627\u0631\u06C1" },
      { slug: "ramadan", name: "Ramadan", urdu: "\u0631\u0645\u0636\u0627\u0646", emoji: "\u{1F319}", pattern: "ramadan|ramzan|ramdan|roza|sehri|taraweeh|tarawe|i'?tikaf|laylat|\\bqadr\\b|zakat|fasting|\u0631\u0645\u0636\u0627\u0646|\u0634\u0628\u0650 \u0642\u062F\u0631|jumm?ah|tawbah|\u062A\u0648\u0628\u06C1" },
      { slug: "eid", name: "Eid & Qurbani", urdu: "\u0639\u06CC\u062F", emoji: "\u{1F410}", pattern: "\\beid|qurbani|adha|bakra|maweshi|\u0642\u0631\u0628\u0627\u0646\u06CC|\u0630\u0648\u0627\u0644\u062D\u062C\u06C1" },
      { slug: "naat", name: "Naat, Makkah & Madina", urdu: "\u0646\u0639\u062A", emoji: "\u{1F54B}", pattern: "naat|madina|makkah|kaaba|qaba|nabawi|durood|salawat|nabi|aqa\\b|ehraam|umrah|\u06A9\u0639\u0628\u06C1|\u062D\u0628\u06CC\u0628|\u062F\u0631\u0648\u062F" },
      { slug: "taleem", name: "Taleem & Mazmoon", urdu: "\u062A\u0639\u0644\u06CC\u0645", emoji: "\u{1F4DA}", pattern: "mazmoon|\u0645\u0636\u0645\u0648\u0646|insha|essay|writing|\u0644\u06A9\u06BE\u0627\u0626\u06CC|\u0627\u0644\u0641\u0627\u0638|huroof|maths|multiplication|skills" },
      { slug: "ijtima", name: "Ijtima & Mehfil", urdu: "\u0627\u062C\u062A\u0645\u0627\u0639", emoji: "\u{1F54C}", pattern: "ijtima|mehfil|gathering|\u0627\u062C\u062A\u0645\u0627\u0639" },
      { slug: "islah", name: "Islahi Bayanat", urdu: "\u0627\u0635\u0644\u0627\u062D\u06CC \u0628\u06CC\u0627\u0646", emoji: "\u{1F4A1}", pattern: "duniya|dunya|ana parasti|hudood|fasad|\u0641\u0633\u0627\u062F|shak|sunnat|shariat|sahaba|aakhirat|reminder|ita'?at|\u0627\u0637\u0627\u0639\u062A|\u0635\u062D\u0628\u062A|mohabbat|world|depression|\u0688\u067E\u0631\u06CC\u0634\u0646|scholars|kalima|shaban|shab|\u0634\u0639\u0628\u0627\u0646" }
    ],
    /* ---- Series (playlists) ke khoobsurat naam — baqi playlists khud aa jati hain ---- */
    seriesMeta: {
      PLaxrr4sbQqxl6HXJZJzjE0j8S60_Qjydz: { slug: "hizbul-bahr", name: "Hizbul Bahr \u2014 Mukammal Silsila", urdu: "\u062D\u0632\u0628 \u0627\u0644\u0628\u062D\u0631", emoji: "\u{1F30A}" },
      PLfZoSXHbV54k: { slug: "sultan-ul-azkar", name: "Sultan ul Azkar", urdu: "\u0633\u0644\u0637\u0627\u0646 \u0627\u0644\u0627\u0630\u06A9\u0627\u0631", emoji: "\u{1F4FF}" },
      PLYi3BSNkwL1w: { slug: "salana-ijtima-2026", name: "Salana Ijtima 2026", urdu: "\u0633\u0627\u0644\u0627\u0646\u06C1 \u0627\u062C\u062A\u0645\u0627\u0639", emoji: "\u{1F54C}" },
      "PLEsrpjGWt-V0": { slug: "kashf-series", name: "Kashf Series", urdu: "\u06A9\u0634\u0641 \u06A9\u06CC \u062D\u0642\u06CC\u0642\u062A", emoji: "\u{1F441}\uFE0F" },
      PLaxrr4sbQqxnwjWGc_v4ydyCliA9Xo66B: { slug: "ramadan-special-2026", name: "Ramadan Special Series", urdu: "\u0631\u0645\u0636\u0627\u0646 \u0627\u0644\u0645\u0628\u0627\u0631\u06A9", emoji: "\u{1F319}" },
      PLaxrr4sbQqxngsUt7QdILrfgEprx59Q7J: { slug: "istikhara-guide", name: "Istikhara Guide", urdu: "\u0627\u0633\u062A\u062E\u0627\u0631\u06C1", emoji: "\u{1F9ED}" },
      PLaxrr4sbQqxmTglWr7vUIp5IajfyVYr6B: { slug: "amal-e-hubb", name: "Amal-e-Hubb Complete Course", urdu: "\u0639\u0645\u0644\u0650 \u062D\u0628", emoji: "\u{1F49E}" },
      PLaxrr4sbQqxmjexMpSnxBobuWrJloLDyz: { slug: "mazmoon-naveesi", name: "Mazmoon Naveesi (Urdu)", urdu: "\u0645\u0636\u0645\u0648\u0646 \u0646\u0648\u06CC\u0633\u06CC", emoji: "\u270D\uFE0F" },
      PLaxrr4sbQqxmmHPM1RazsYKIyzOWtmKFW: { slug: "mah-e-shaban", name: "Mah-e-Shaban", urdu: "\u0645\u0627\u06C1\u0650 \u0634\u0639\u0628\u0627\u0646", emoji: "\u2728" },
      PLMh3J3QAaLY0: { slug: "amliyat-series", name: "Amliyat Series \u2014 Ilm-e-Amliyat & Abjad", urdu: "\u0639\u0644\u0645\u0650 \u0639\u0645\u0644\u06CC\u0627\u062A", emoji: "\u{1F522}" },
      "PLC-e1qNkhwrk": { slug: "alif-harfi-alif-noori", name: "Alif Harfi, Alif Noori \u2014 Tehqeeqi Jaiza", urdu: "\u0627\u0644\u0641 \u062D\u0631\u0641\u06CC\u060C \u0627\u0644\u0641 \u0646\u0648\u0631\u06CC", emoji: "\u2712\uFE0F" },
      PLCrnbPMdNzZ4: { slug: "all-videos", name: "HNS TV \u2014 All Videos", urdu: "\u062A\u0645\u0627\u0645 \u0648\u06CC\u0688\u06CC\u0648\u0632", emoji: "\u{1F4FA}" }
    }
  };

  // js/core.js
  var SITE = { name: CONFIG.channel.name, ...CONFIG.site };
  var state = {
    shell: "web",
    // "web" = browser / install ki hui app, "android" = HNS TV Android app (APK) ke andar
    apk: "",
    // Android app (APK) download ka link
    source: null,
    // 💻 Source Code page ki files (sirf preview build mein)
    user: null,
    // 🔐 login user {id, name, email, admin} — ya null (backend.js / auth.js)
    courses: [],
    // 💰 paid courses (video IDs sirf kharidne wale ko backend se milti hain)
    owned: [],
    // 💰 kharide hue courses ke slugs
    payment: {},
    // 💳 Easypaisa details
    icons: {},
    channel: {},
    videos: [],
    map: /* @__PURE__ */ new Map(),
    series: [],
    topics: [],
    posts: [],
    images: {},
    generatedAt: ""
  };
  var TOPIC_RE = CONFIG.topics.map((t) => ({ slug: t.slug, re: new RegExp(t.pattern, "i") }));
  var topicsOf = (title) => TOPIC_RE.filter((t) => t.re.test(title || "")).map((t) => t.slug);
  function buildCourses(catalogCourses = []) {
    return CONFIG.paidCourses.map((c) => {
      const found = catalogCourses.find((x) => x.id === c.id || x.slug === c.slug) || {};
      return {
        ...c,
        currency: CONFIG.payment.currency,
        title: found.title || c.name,
        description: found.description || "",
        status: found.status || "unknown",
        count: found.count || (found.titles || []).length || found.hidden_count || 0,
        titles: found.titles || [],
        durations: found.durations || []
      };
    });
  }
  function applyCatalog(d) {
    state.courses = buildCourses(d.courses || []);
    state.posts = d.posts || [];
    state.channel = { url: `https://www.youtube.com/${CONFIG.channel.handle}`, id: CONFIG.channel.id, handle: CONFIG.channel.handle, ...d.channel || {} };
    state.series = (d.series || []).map((s) => ({ ...s, ...CONFIG.seriesMeta[s.id] || {} }));
    state.topics = CONFIG.topics.map(({ slug, name, urdu, emoji }) => ({ slug, name, urdu, emoji }));
    state.generatedAt = d.generated_at || "";
    state.images = Object.assign(
      { logo: state.channel.avatar || "images/logo.svg", banner: state.channel.banner || "images/hero.jpg", hero: "images/hero.jpg" },
      state.images || {}
    );
    setVideos((d.videos || []).map((v) => ({ ...v, topics: v.topics && v.topics.length ? v.topics : topicsOf(v.title) })));
  }
  function initData(cfg) {
    state.shell = cfg.shell === "android" ? "android" : "web";
    state.apk = cfg.apk || "";
    state.source = cfg.source || null;
    state.owned = cfg.owned || [];
    state.payment = { ...CONFIG.payment };
    state.icons = cfg.icons || {};
    state.images = cfg.images || {};
    applyCatalog(cfg.data || {});
  }
  function setVideos(list) {
    state.videos = list;
    state.map = new Map(list.map((v) => [v.id, v]));
  }
  var links = {
    get channel() {
      return state.channel.url || `https://www.youtube.com/${CONFIG.channel.handle}`;
    },
    get subscribe() {
      return `${links.channel}?sub_confirmation=1`;
    },
    get videos() {
      return `${links.channel}/videos`;
    },
    get shorts() {
      return `${links.channel}/shorts`;
    },
    get playlists() {
      return `${links.channel}/playlists`;
    },
    get live() {
      return `${links.channel}/live`;
    },
    get community() {
      return `${links.channel}/posts`;
    }
  };
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var esc = (s = "") => String(s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);
  var hasUrdu = (s = "") => /[\u0600-\u06FF]/.test(s);
  var titleOf = (v) => v && (v.clean || v.title) || "HNS TV Video";
  function formatViews(n) {
    if (!n) return "New";
    if (n >= 1e6) return `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M views`;
    if (n >= 1e3) return `${(n / 1e3).toFixed(n >= 1e4 ? 0 : 1).replace(/\.0$/, "")}K views`;
    return `${n} ${n === 1 ? "view" : "views"}`;
  }
  var parseDate = (d) => new Date(d && d.length === 10 ? `${d}T12:00:00Z` : d);
  function timeAgo(date) {
    if (!date) return "";
    const diff = (Date.now() - parseDate(date).getTime()) / 1e3;
    if (!Number.isFinite(diff) || diff < 60) return "just now";
    const units = [[31536e3, "year"], [2592e3, "month"], [604800, "week"], [86400, "day"], [3600, "hour"], [60, "minute"]];
    for (const [secs, unit] of units) {
      const v = Math.floor(diff / secs);
      if (v >= 1) return `${v} ${unit}${v > 1 ? "s" : ""} ago`;
    }
    return "just now";
  }
  var isRecent = (date, days = 14) => !!date && Date.now() - parseDate(date).getTime() < days * 864e5;
  var durationToSec = (d) => d ? String(d).split(":").map(Number).reduce((acc, n) => acc * 60 + (Number.isFinite(n) ? n : 0), 0) : 0;
  function formatTotal(sec) {
    if (!sec) return "";
    const h = Math.floor(sec / 3600);
    const m = Math.round(sec % 3600 / 60);
    return h ? `${h}h ${m}m` : `${Math.max(m, 1)} min`;
  }
  var thumb = (id, q = "hq") => `https://i.ytimg.com/vi/${id}/${{ max: "maxresdefault", mq: "mqdefault", sd: "sddefault" }[q] || "hqdefault"}.jpg`;
  var shortThumb = (id) => `https://i.ytimg.com/vi/${id}/oardefault.jpg`;
  var ytUrl = (v) => v.kind === "short" ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`;
  var embedUrl = (id, autoplay2 = true) => `https://www.youtube.com/embed/${id}?autoplay=${autoplay2 ? 1 : 0}&rel=0&modestbranding=1&playsinline=1`;
  var sortByDate = (list) => [...list].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  var sortByViews = (list) => [...list].sort((a, b) => (b.views || 0) - (a.views || 0));
  function debounce(fn, ms = 150) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), ms);
    };
  }
  var GENERIC_TAGS = /^(youtubeshorts|shorts?|ytshorts?|shortfeed|shortvideo|shortyoutubesearch|viral\w*|vairl|vairalvideo|top\w*|growmyaccount|trending\w*|ytstudio|ytcontent|youtube\w*|4kwatchtime|discoverpakistan|unescosite|like|love|hnstv\w*|education|islamicvideo|islamiccontent|knowledge|motivation)$/i;
  function cleanTitle(raw = "") {
    let t = String(raw).replace(/https?:\/\/\S+/g, " ").replace(/#[^\s#]*/g, " ").replace(/\*\*/g, "").replace(/[[\]]/g, " | ").replace(/[“”"]/g, "").replace(/\(\s*\)/g, " ").replace(/\s*\|\s*(\|\s*)+/g, " | ").replace(/\s+/g, " ").trim().replace(/^[|\-–—:.\s]+|[|\-–—:.\s]+$/g, "").trim();
    if (t.length < 3) {
      const tags = (String(raw).match(/#([^\s#]+)/g) || []).map((x) => x.slice(1)).filter((x) => !GENERIC_TAGS.test(x)).map((x) => x.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase()));
      t = tags.slice(0, 3).join(" \xB7 ") || "HNS TV Islamic Short";
    }
    return t;
  }
  var findCourse = (slug) => state.courses.find((c) => c.slug === slug || c.id === slug);
  var isOwned = (slug) => state.owned.includes(slug) || !!(findCourse(slug) || {}).owned;
  var formatPrice = (c) => `${c.currency || "Rs"} ${Number(c.price || 0).toLocaleString("en-US")}`;
  var findSeries = (slug) => state.series.find((s) => s.slug === slug || s.id === slug);
  var findTopic = (slug) => state.topics.find((t) => t.slug === slug);
  var seriesOfVideo = (id) => state.series.filter((s) => s.slug !== "all-videos" && s.video_ids.includes(id));
  function seriesStats(s) {
    const vids = s.video_ids.map((id) => state.map.get(id)).filter(Boolean);
    return {
      vids,
      totalSec: vids.reduce((a, v) => a + durationToSec(v.duration), 0),
      views: vids.reduce((a, v) => a + (v.views || 0), 0),
      latest: vids.reduce((a, v) => (v.date || "") > a ? v.date : a, "")
    };
  }
  var seriesBlurb = (s) => (s.description || "").replace(/#[^\s#]+/g, "").replace(/\*/g, "").replace(/\s+/g, " ").trim() || `${s.name} \u2014 HNS TV ki mukammal series. ${s.video_ids.length} videos, bilkul free. Shuru se aakhir tak tarteeb se dekhein.`;
  function sortSeries(mode) {
    if (mode === "recommended") return state.series;
    const rows = state.series.map((s) => ({ s, ...seriesStats(s) }));
    if (mode === "popular") rows.sort((a, b) => b.views - a.views);
    else rows.sort((a, b) => b.latest.localeCompare(a.latest));
    return rows.map((r) => r.s);
  }
  function countTopics() {
    const c = {};
    for (const v of state.videos) for (const t of v.topics || []) c[t] = (c[t] || 0) + 1;
    return c;
  }
  var normalize = (s) => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
  var skeleton = (s) => normalize(s).replace(/[aeiouy\s-]/g, "");
  function matchText(q) {
    const terms = normalize(q).split(" ").filter(Boolean);
    return (text) => {
      if (!terms.length) return false;
      const t = normalize(text);
      const sk = skeleton(text);
      return terms.every((term) => {
        if (t.includes(term)) return true;
        const tsk = skeleton(term);
        return term.length >= 4 && tsk.length >= 3 && sk.includes(tsk);
      });
    };
  }
  function searchAll(q) {
    if (!String(q || "").trim()) return { series: [], videos: [] };
    const m = matchText(q);
    return {
      series: state.series.filter((s) => m(`${s.name} ${s.title} ${s.urdu} ${s.slug}`)),
      videos: state.videos.filter((v) => m(`${v.title} ${v.clean}`))
    };
  }
  var ls = {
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
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
      }
    }
  };
  var mem = { saved: ls.get("hnstv:saved", []), history: ls.get("hnstv:history", []), autoplay: ls.get("hnstv:autoplay", true) };
  var listeners = /* @__PURE__ */ new Set();
  var emit = (type) => listeners.forEach((fn) => fn(type));
  var saved = {
    list: () => mem.saved,
    has: (id) => mem.saved.includes(id),
    toggle(id) {
      mem.saved = mem.saved.includes(id) ? mem.saved.filter((x) => x !== id) : [id, ...mem.saved];
      ls.set("hnstv:saved", mem.saved);
      emit("saved");
      return mem.saved.includes(id);
    },
    clear() {
      mem.saved = [];
      ls.set("hnstv:saved", []);
      emit("saved");
    }
  };
  var watched = {
    list: () => mem.history,
    has: (id) => mem.history.includes(id),
    add(id) {
      if (mem.history[0] === id) return;
      mem.history = [id, ...mem.history.filter((x) => x !== id)].slice(0, 200);
      ls.set("hnstv:history", mem.history);
      emit("history");
    },
    clear() {
      mem.history = [];
      ls.set("hnstv:history", []);
      emit("history");
    }
  };
  var autoplay = {
    get: () => mem.autoplay,
    set(v) {
      mem.autoplay = !!v;
      ls.set("hnstv:autoplay", mem.autoplay);
      emit("autoplay");
    }
  };
  var HASH = true;
  var onNavigate = () => {
  };
  function configureRouter(mode, handler) {
    HASH = mode !== "history";
    onNavigate = handler || onNavigate;
  }
  var href = (path) => HASH ? `#${path}` : path;
  function currentRoute() {
    const raw = HASH ? location.hash.slice(1) || "/" : location.pathname + location.search;
    const [p, q = ""] = raw.split("?");
    const path = p.startsWith("/") ? p : `/${p}`;
    const segments = path.split("/").filter(Boolean).map((s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return s;
      }
    });
    return { path, segments, query: new URLSearchParams(q) };
  }
  function navigate(path) {
    if (HASH) {
      if (location.hash === `#${path}`) window.dispatchEvent(new HashChangeEvent("hashchange"));
      else location.hash = path;
    } else {
      history.pushState({}, "", path);
      onNavigate();
    }
  }
  var siteUrl = (path) => HASH ? `${location.origin}${location.pathname}#${path}` : `${location.origin}${path}`;
  var shareUrl = (path, youtubeLink = links.channel) => state.shell === "android" ? youtubeLink : siteUrl(path);
  function openExternal(url) {
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  var toastTimer;
  function toast(text) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
    el.classList.remove("show");
    void el.offsetWidth;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 3200);
  }
  async function copyText(text, message = "Link copy ho gaya \u2705") {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
      }
      ta.remove();
    }
    toast(message);
  }
  async function refreshLatest() {
    let added = [];
    let updated = [];
    try {
      const feed = `https://www.youtube.com/feeds/videos.xml?channel_id=${state.channel.id || CONFIG.channel.id}`;
      const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed)}`);
      const j = await res.json();
      if (j.status !== "ok") throw new Error("rss failed");
      for (const it of j.items || []) {
        const id = (String(it.link).match(/(?:v=|shorts\/)([\w-]{11})/) || [])[1];
        if (!id) continue;
        const date = `${String(it.pubDate).replace(" ", "T")}Z`;
        const old = state.map.get(id);
        if (old) {
          if (old.date !== date) updated.push({ ...old, date });
        } else {
          added.push({ id, title: it.title, clean: cleanTitle(it.title), kind: it.link.includes("/shorts/") ? "short" : "video", views: 0, date, duration: "", topics: topicsOf(it.title) });
        }
      }
    } catch {
      return { added: [], updated: [] };
    }
    if (added.length || updated.length) {
      const upd = new Map(updated.map((u) => [u.id, u]));
      const fresh = added.filter((a) => !state.map.has(a.id));
      setVideos([...fresh, ...state.videos.map((v) => upd.has(v.id) ? { ...v, ...upd.get(v.id) } : v)]);
      added = fresh;
    }
    return { added, updated };
  }
  var UA = navigator.userAgent || "";
  var device = {
    ios: /iphone|ipad|ipod/i.test(UA) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1,
    android: /android/i.test(UA),
    mobile: /android|iphone|ipad|ipod|mobile/i.test(UA),
    standalone: () => typeof window.matchMedia === "function" && window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true
  };
  var installEvent = null;
  var installListeners = /* @__PURE__ */ new Set();
  var installChanged = () => installListeners.forEach((fn) => fn());
  var pwa = {
    /** Browser "Install" ka popup dikhane ke liye tayyar hai? (Android Chrome / Computer) */
    canPrompt: () => !!installEvent,
    /** App ke andar chal rahe hain? (install ki hui app ya Android APK) */
    installed: () => state.shell === "android" || device.standalone(),
    onChange(fn) {
      installListeners.add(fn);
      return () => installListeners.delete(fn);
    },
    async prompt() {
      if (!installEvent) return "unavailable";
      const e = installEvent;
      installEvent = null;
      e.prompt();
      const choice = await e.userChoice.catch(() => ({ outcome: "dismissed" }));
      installChanged();
      return choice.outcome;
    }
  };
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    installEvent = e;
    installChanged();
  });
  window.addEventListener("appinstalled", () => {
    installEvent = null;
    installChanged();
    toast("\u2705 HNS TV App aap ke mobile mein install ho gayi!");
  });
  async function setupPWA() {
    if (state.shell !== "web") return;
    if (state.icons.apple && !document.querySelector('link[rel="apple-touch-icon"]')) {
      const l = document.createElement("link");
      l.rel = "apple-touch-icon";
      l.href = state.icons.apple;
      document.head.appendChild(l);
    }
    const secure = location.protocol === "https:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
    if ("serviceWorker" in navigator && secure) {
      navigator.serviceWorker.register("sw.js").catch(() => {
      });
    }
    if (!secure || typeof URL.createObjectURL !== "function") return;
    let link = document.querySelector('link[rel="manifest"]');
    try {
      const res = link ? await fetch(link.href, { cache: "no-store" }) : null;
      if (res && res.ok && !(res.headers.get("content-type") || "").includes("text/html")) return;
    } catch {
    }
    const start = location.href.split("#")[0].split("?")[0];
    const manifest = {
      name: "HNS TV \u2014 Islamic Knowledge & Spirituality",
      short_name: "HNS TV",
      start_url: start,
      scope: start.replace(/[^/]*$/, ""),
      display: "standalone",
      background_color: "#040a1c",
      theme_color: "#0a1633",
      icons: [
        state.icons.icon192 && { src: state.icons.icon192, sizes: "192x192", type: "image/png", purpose: "any" },
        state.icons.icon512 && { src: state.icons.icon512, sizes: "512x512", type: "image/png", purpose: "any" }
      ].filter(Boolean)
    };
    if (!link) {
      link = document.createElement("link");
      link.rel = "manifest";
      document.head.appendChild(link);
    }
    link.href = URL.createObjectURL(new Blob([JSON.stringify(manifest)], { type: "application/manifest+json" }));
  }

  // js/backend.js
  var FB_VERSION = "10.14.1";
  var fbUrl = (m) => `https://www.gstatic.com/firebasejs/${FB_VERSION}/firebase-${m}.js`;
  var isAdminEmail = (email) => !!email && CONFIG.adminEmails.map((e) => e.toLowerCase()).includes(String(email).toLowerCase());
  var nowIso = () => (/* @__PURE__ */ new Date()).toISOString();
  var uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
  var EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  var ls2 = {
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
      }
    }
  };
  var b64 = (bytes) => btoa(String.fromCharCode(...bytes));
  var unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  async function pbkdf2(password, saltB64, rounds = 12e4) {
    if (!(globalThis.crypto && crypto.subtle)) throw new Error("Is browser mein secure login nahi chal sakta (https zaroori hai)");
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: unb64(saltB64), iterations: rounds }, key, 256);
    return b64(new Uint8Array(bits));
  }
  var wait = (ms) => new Promise((r) => setTimeout(r, ms));
  var K = { users: "hnstv:users", session: "hnstv:session", questions: "hnstv:questions", payments: "hnstv:payments", grants: "hnstv:grants", courses: "hnstv:course-videos", catalog: "hnstv:catalog", admin: "hnstv:admin" };
  var pubUser = (u) => u ? { id: u.id, name: u.name, email: u.email, created_at: u.created_at, admin: isAdminEmail(u.email) || !!u.admin } : null;
  function localProvider() {
    const listeners3 = /* @__PURE__ */ new Set();
    let current = null;
    const users = () => ls2.get(K.users, []);
    const emit3 = () => listeners3.forEach((fn) => fn(current));
    const session = ls2.get(K.session, null);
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
        onChange: (fn) => (listeners3.add(fn), () => listeners3.delete(fn)),
        async signup({ name, email, password }) {
          const list = users();
          if (list.some((u2) => u2.email === email)) throw new Error("Yeh email pehle se registered hai \u2014 Login karein");
          const salt = b64(crypto.getRandomValues(new Uint8Array(16)));
          const u = { id: uid(), name, email, salt, hash: await pbkdf2(password, salt), created_at: nowIso() };
          ls2.set(K.users, [...list, u]);
          ls2.set(K.session, { uid: u.id });
          current = pubUser(u);
          emit3();
          return current;
        },
        async login({ email, password }) {
          const u = users().find((x) => x.email === email);
          const ok = u && await pbkdf2(password, u.salt) === u.hash;
          if (!ok) {
            await wait(400);
            throw new Error("Email ya password ghalat hai");
          }
          ls2.set(K.session, { uid: u.id });
          current = pubUser(u);
          emit3();
          return current;
        },
        async logout() {
          ls2.set(K.session, null);
          current = null;
          emit3();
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
          ls2.set(K.users, list);
          ls2.set(K.session, { uid: u.id });
          current = pubUser(u);
          emit3();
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
          ls2.set(K.session, { uid: current.id, admin: true });
          emit3();
          return current;
        }
      },
      questions: {
        async list(videoId) {
          return ls2.get(K.questions, []).filter((q) => q.video_id === videoId).sort((a, b) => b.created_at.localeCompare(a.created_at));
        },
        async add(videoId, question) {
          const u = requireUser();
          const q = { id: uid(), video_id: videoId, uid: u.id, name: u.name, question, answer: "", created_at: nowIso(), answered_at: null };
          ls2.set(K.questions, [q, ...ls2.get(K.questions, [])]);
          return q;
        },
        async all() {
          requireAdmin();
          return ls2.get(K.questions, []).sort((a, b) => b.created_at.localeCompare(a.created_at));
        },
        async answer(id, answer) {
          requireAdmin();
          ls2.set(K.questions, ls2.get(K.questions, []).map((q) => q.id === id ? { ...q, answer, answered_at: answer ? nowIso() : null } : q));
        },
        async remove(id) {
          requireAdmin();
          ls2.set(K.questions, ls2.get(K.questions, []).filter((q) => q.id !== id));
        }
      },
      payments: {
        async submit({ course, amount, sender_number, tid, note }) {
          const u = requireUser();
          const all = ls2.get(K.payments, []);
          if (all.some((p2) => p2.tid === tid && p2.status !== "rejected")) throw new Error("Yeh Transaction ID pehle se darj hai \u2014 admin tasdeeq kar raha hai");
          const p = { id: uid(), uid: u.id, name: u.name, email: u.email, course, amount, sender_number, tid, note, status: "pending", created_at: nowIso(), reviewed_at: null };
          ls2.set(K.payments, [p, ...all]);
          return p;
        },
        async mine() {
          const u = current;
          return u ? ls2.get(K.payments, []).filter((p) => p.uid === u.id) : [];
        },
        async list(status = "pending") {
          requireAdmin();
          return ls2.get(K.payments, []).filter((p) => status === "all" || p.status === status);
        },
        async review(id, approve) {
          requireAdmin();
          const all = ls2.get(K.payments, []);
          const p = all.find((x) => x.id === id);
          if (!p) throw new Error("Payment nahi mili");
          p.status = approve ? "approved" : "rejected";
          p.reviewed_at = nowIso();
          ls2.set(K.payments, all);
          if (approve) await this.grantUid(p.uid, p.course, "payment", p.email, p.name);
        },
        async grantUid(userId, course, source, email = "", name = "") {
          const grants = ls2.get(K.grants, []).filter((g) => !(g.uid === userId && g.course === course));
          grants.push({ id: uid(), uid: userId, email, name, course, source, granted_at: nowIso() });
          ls2.set(K.grants, grants);
        }
      },
      courses: {
        async owned() {
          const u = current;
          if (!u) return [];
          return ls2.get(K.grants, []).filter((g) => g.uid === u.id || g.email && g.email === u.email).map((g) => g.course);
        },
        async videos(slug) {
          const owned = await this.owned();
          if (!owned.includes(slug) && !(current && current.admin)) throw new Error("Yeh course aap ke paas nahi hai");
          return ls2.get(K.courses, {})[slug] || [];
        },
        async setVideos(slug, videos) {
          requireAdmin();
          ls2.set(K.courses, { ...ls2.get(K.courses, {}), [slug]: videos });
        },
        async grants() {
          requireAdmin();
          return ls2.get(K.grants, []);
        },
        async grant(email, course) {
          requireAdmin();
          const u = users().find((x) => x.email === email.toLowerCase());
          if (!u) throw new Error(`Is email ka user is device par nahi: ${email}`);
          await localProviderRef.payments.grantUid(u.id, course, "admin", u.email, u.name);
        },
        async revoke(id) {
          requireAdmin();
          ls2.set(K.grants, ls2.get(K.grants, []).filter((g) => g.id !== id));
        }
      },
      users: {
        async list() {
          requireAdmin();
          return users().map(pubUser);
        }
      },
      catalog: {
        async get() {
          return ls2.get(K.catalog, null);
        },
        async set(data) {
          requireAdmin();
          ls2.set(K.catalog, { data, updated_at: nowIso() });
        }
      }
    };
  }
  var localProviderRef = null;
  async function firebaseProvider(cfg) {
    const [{ initializeApp }, A, F] = await Promise.all([import(fbUrl("app")), import(fbUrl("auth")), import(fbUrl("firestore"))]);
    const app = initializeApp(cfg);
    const auth = A.getAuth(app);
    const db = F.getFirestore(app);
    const listeners3 = /* @__PURE__ */ new Set();
    let current = null;
    let readyResolve;
    const ready = new Promise((r) => readyResolve = r);
    const toUser = (fu) => fu ? { id: fu.uid, name: fu.displayName || fu.email.split("@")[0], email: fu.email, created_at: fu.metadata?.creationTime || "", admin: isAdminEmail(fu.email) } : null;
    A.onAuthStateChanged(auth, (fu) => {
      current = toUser(fu);
      listeners3.forEach((fn) => fn(current));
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
      const code = e && e.code || "";
      const map = {
        "auth/email-already-in-use": "Yeh email pehle se registered hai \u2014 Login karein",
        "auth/invalid-credential": "Email ya password ghalat hai",
        "auth/wrong-password": "Email ya password ghalat hai",
        "auth/user-not-found": "Email ya password ghalat hai",
        "auth/weak-password": "Password kam az kam 8 huroof ka rakhein",
        "auth/too-many-requests": "Bohat zyada koshishein \u2014 thori der baad dobara try karein",
        "auth/network-request-failed": "Internet nahi \u2014 dobara koshish karein",
        "permission-denied": "Ijazat nahi (Firestore rules check karein)"
      };
      return new Error(map[code] || e && e.message || "Kuch ghalat ho gaya");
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
        onChange: (fn) => (listeners3.add(fn), () => listeners3.delete(fn)),
        signup: wrap(async ({ name, email, password }) => {
          const cred = await A.createUserWithEmailAndPassword(auth, email, password);
          await A.updateProfile(cred.user, { displayName: name });
          current = { ...toUser(cred.user), name };
          await userDoc(current);
          listeners3.forEach((fn) => fn(current));
          return current;
        }),
        login: wrap(async ({ email, password }) => {
          const cred = await A.signInWithEmailAndPassword(auth, email, password);
          current = toUser(cred.user);
          userDoc(current).catch(() => {
          });
          return current;
        }),
        logout: wrap(() => A.signOut(auth)),
        forgot: wrap(async (email) => {
          await A.sendPasswordResetEmail(auth, email);
          return { via: "email", message: "Agar yeh email registered hai to password reset link email kar diya gaya hai \u2014 inbox (aur spam) check karein." };
        }),
        async adminLogin() {
          throw new Error("Firebase mode: admin email se login karein (config.js \u2192 adminEmails)");
        }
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
        })
      },
      payments: {
        submit: wrap(async ({ course, amount, sender_number, tid, note }) => {
          const u = requireUser();
          const dup = await F.getDocs(F.query(F.collection(db, "payments"), F.where("tid", "==", tid), F.limit(1)));
          if (!dup.empty && dup.docs[0].data().status !== "rejected") throw new Error("Yeh Transaction ID pehle se darj hai \u2014 admin tasdeeq kar raha hai");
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
        })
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
          if (snap.empty) throw new Error(`Is email ka koi user nahi: ${email} \u2014 user pehle website par Sign Up kare`);
          const u = snap.docs[0];
          await F.setDoc(F.doc(db, "users", u.id, "courses", course), { course, source: "admin", email: u.data().email, name: u.data().name || "", granted_at: nowIso() });
        }),
        revoke: wrap(async (id) => {
          requireAdmin();
          const [userId, course] = id.split("/");
          await F.deleteDoc(F.doc(db, "users", userId, "courses", course));
        })
      },
      users: {
        list: wrap(async () => {
          requireAdmin();
          const snap = await F.getDocs(F.query(F.collection(db, "users"), F.limit(500)));
          return snap.docs.map((d) => ({ id: d.id, ...d.data(), admin: isAdminEmail(d.data().email) }));
        })
      },
      catalog: {
        get: wrap(async () => {
          const snap = await F.getDoc(F.doc(db, "catalog", "latest"));
          return snap.exists() ? snap.data() : null;
        }),
        set: wrap(async (data) => {
          requireAdmin();
          await F.setDoc(F.doc(db, "catalog", "latest"), { data: JSON.parse(JSON.stringify(data)), updated_at: nowIso() });
        })
      }
    };
  }
  var provider = null;
  var starting = null;
  function startBackend() {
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
          console.warn("Firebase shuru nahi hua \u2014 local mode:", e);
          provider = localProviderRef;
        }
      }
      return provider;
    })();
    return starting;
  }
  var backend = new Proxy(
    {},
    {
      get(_, key) {
        if (!provider) startBackend();
        if (key === "mode") return provider.mode;
        if (key === "ready") return starting;
        return provider[key];
      }
    }
  );
  var validEmail = (e) => EMAIL_RE.test(e || "") && String(e).length <= 120;

  // js/components.js
  var img = (srcs, alt = "", cls = "", eager = false) => {
    const list = srcs.filter(Boolean);
    return `<img src="${esc(list[0] || "")}"${list.length > 1 ? ` data-fallback="${esc(list.slice(1).join("|"))}"` : ""} alt="${esc(alt)}"${cls ? ` class="${cls}"` : ""} loading="${eager ? "eager" : "lazy"}" decoding="async" referrerpolicy="no-referrer">`;
  };
  var subscribeBtn = (label = "Subscribe", cls = "") => `<a href="${links.subscribe}" target="_blank" rel="noopener" class="btn btn-red ${cls}">${icon("youtube")} ${esc(label)}</a>`;
  var saveButton = (id) => {
    const on = saved.has(id);
    return `<button type="button" class="btn ${on ? "btn-navy" : "btn-soft"}" data-action="save" data-id="${esc(id)}">${icon(on ? "bookmark-check" : "bookmark")} ${on ? "Saved" : "Save"}</button>`;
  };
  var autoplaySwitch = (label = "Autoplay") => `<button type="button" class="switch-btn" data-action="autoplay" aria-pressed="${autoplay.get()}">${icon("repeat")} ${esc(label)} <span class="switch"></span></button>`;
  function shareButtons(url, title, compact2 = false) {
    const text = encodeURIComponent(`${title}
${url}`);
    const c = compact2 ? " btn-round" : "";
    return `<div class="share">
    <a class="btn btn-wa${c}" href="https://wa.me/?text=${text}" target="_blank" rel="noopener" title="WhatsApp par share karein">${icon("whatsapp")}${compact2 ? "" : " WhatsApp"}</a>
    <a class="btn btn-fb${c}" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener" title="Facebook par share karein">${icon("facebook")}${compact2 ? "" : " Facebook"}</a>
    <button type="button" class="btn btn-soft${c}" data-action="copy" data-url="${esc(url)}" title="Link copy karein">${icon("copy")}${compact2 ? "" : " <span>Copy Link</span>"}</button>
    ${compact2 ? "" : `<button type="button" class="btn btn-soft only-touch" data-action="share" data-url="${esc(url)}" data-title="${esc(title)}">${icon("share-2")} Share</button>`}
  </div>`;
  }
  function sectionHeader({ title, highlight = "", subtitle = "", action = "" }) {
    return `<div class="section-head">
    <div>
      <h2 class="section-title">${title}${highlight ? ` <span class="hl">${highlight}</span>` : ""}</h2>
      ${subtitle ? `<p class="section-sub">${subtitle}</p>` : ""}
    </div>
    ${action}
  </div>`;
  }
  var viewAll = (path, label = "View All") => `<a class="view-all" href="${href(path)}">${esc(label)} <span aria-hidden="true">\u2192</span></a>`;
  function pills(name, options, value) {
    return `<div class="pills" data-pills="${name}">${options.map(
      (o) => `<button type="button" class="pill${o.value === value ? " active" : ""}" data-value="${o.value}">${o.icon ? icon(o.icon) : ""}${esc(o.label)}${o.count != null ? `<span class="pill-count">${o.count}</span>` : ""}</button>`
    ).join("")}</div>`;
  }
  function bindPills(root, name, onChange) {
    const box = root.querySelector(`[data-pills="${name}"]`);
    if (!box) return;
    box.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-value]");
      if (!btn || btn.classList.contains("active")) return;
      box.querySelectorAll(".pill").forEach((p) => p.classList.toggle("active", p === btn));
      onChange(btn.dataset.value);
    });
  }
  function pageHero(eyebrow, title, subtitle = "", extra = "") {
    return `<div class="page-hero">
    <div class="glow glow-a"></div><div class="glow glow-b"></div>
    <div class="container page-hero-inner">
      <p class="eyebrow">${esc(eyebrow)}</p>
      <h1 class="page-hero-title">${title}</h1>
      ${subtitle ? `<p class="page-hero-sub">${subtitle}</p>` : ""}
      ${extra}
    </div>
  </div>`;
  }
  var emptyState = (emoji, title, text = "", action = "") => `<div class="empty"><div class="empty-icon">${emoji}</div><h3>${esc(title)}</h3>${text ? `<p>${esc(text)}</p>` : ""}${action ? `<div class="empty-action">${action}</div>` : ""}</div>`;
  function videoCard(v) {
    const title = titleOf(v);
    return `<a class="card vcard" href="${href(`/watch/${v.id}`)}">
    <div class="thumb">
      ${img([thumb(v.id, "hq"), thumb(v.id, "mq")], title)}
      <span class="vcard-play"><span>${icon("play", "fill")}</span></span>
      <div class="badges">${isRecent(v.date) ? `<span class="badge-new">New</span>` : ""}${v.kind === "live" ? `<span class="badge-live">${icon("radio")} Live Replay</span>` : ""}</div>
      ${v.duration ? `<span class="duration">${esc(v.duration)}</span>` : ""}
      ${watched.has(v.id) ? `<span class="watched-tag">${icon("circle-check")} Dekh li</span>` : ""}
    </div>
    <div class="vcard-body">
      <h3 dir="auto" class="vcard-title clamp-2${hasUrdu(title) ? " is-urdu" : ""}">${esc(title)}</h3>
      <p class="vcard-meta">${icon("eye")}<span>${formatViews(v.views)}</span>${v.date ? `<span class="dot">\u2022</span><span>${timeAgo(v.date)}</span>` : ""}</p>
    </div>
  </a>`;
  }
  function shortCard(v, index) {
    const title = titleOf(v);
    return `<button type="button" class="scard" data-short-index="${index}" aria-label="${esc(title)}">
    ${img([shortThumb(v.id), thumb(v.id, "hq")], title)}
    <span class="scard-tag">Short</span>
    <span class="scard-play">${icon("play", "fill")}</span>
    <span class="scard-body">
      <span dir="auto" class="scard-title clamp-2">${esc(title)}</span>
      <span class="scard-views">${icon("eye")} ${formatViews(v.views)}</span>
    </span>
  </button>`;
  }
  function shortsGrid(list, allIds = list.map((v) => v.id), cls = "grid grid-shorts") {
    return `<div class="${cls}" data-shorts="${allIds.join(",")}">${list.map((v) => shortCard(v, allIds.indexOf(v.id))).join("")}</div>`;
  }
  function seriesCard(s) {
    const { views, totalSec } = seriesStats(s);
    const total = s.video_ids.length;
    const done = s.video_ids.filter((id) => watched.has(id)).length;
    const pct = Math.round(done / Math.max(total, 1) * 100);
    return `<a class="card series-card" href="${href(`/series/${s.slug}`)}">
    <div class="thumb series-thumb">
      ${img([s.thumb, thumb(s.video_ids[0], "hq")], s.name)}
      <div class="series-count">${icon("list-video")}<b>${total}</b><span>Videos</span></div>
      <span class="free-tag">Free</span>
      <span class="series-play">${icon("play", "fill")}</span>
    </div>
    <div class="series-body">
      <p class="series-urdu"><span>${s.emoji}</span><span class="naskh">${esc(s.urdu)}</span></p>
      <h3 class="series-title clamp-2">${esc(s.name)}</h3>
      <p class="series-desc clamp-3" dir="auto">${esc(seriesBlurb(s))}</p>
      ${done ? `<div class="progress"><div class="progress-bar" style="width:${pct}%"></div></div><p class="progress-text">${done}/${total} dekh li (${pct}%)</p>` : ""}
      <div class="series-foot">
        ${totalSec ? `<span>${icon("clock")} ${formatTotal(totalSec)}</span>` : ""}
        <span>${icon("eye")} ${formatViews(views)}</span>
        <span class="series-go">${done ? "Continue" : "Start"} ${icon("arrow-right")}</span>
      </div>
    </div>
  </a>`;
  }
  function videoRow(v, link, { index, active = false, seen = false } = {}) {
    const title = titleOf(v);
    const num2 = index === void 0 ? "" : `<span class="row-index${seen && !active ? " seen" : ""}">${active ? icon("play", "fill") : seen ? icon("circle-check") : index}</span>`;
    return `<a class="row${active ? " active" : ""}" href="${link}">
    ${num2}
    <div class="row-thumb">
      ${img([thumb(v.id, "mq")], title)}
      ${v.duration ? `<span class="row-dur">${esc(v.duration)}</span>` : ""}
      ${v.kind === "short" ? `<span class="row-short">Short</span>` : ""}
    </div>
    <div class="row-body">
      <h4 dir="auto" class="row-title clamp-2${hasUrdu(title) ? " is-urdu" : ""}">${esc(title)}</h4>
      <p class="row-meta">${formatViews(v.views)}${v.date ? ` \u2022 ${timeAgo(v.date)}` : ""}</p>
    </div>
  </a>`;
  }
  function subscribeCTA() {
    return `<div class="container"><div class="cta">
    ${img([state.images.banner], "", "cta-bg")}
    <div class="cta-shade"></div>
    <div class="cta-inner">
      <div>
        <p class="cta-urdu" dir="rtl">\u0633\u0628\u0633\u06A9\u0631\u0627\u0626\u0628 \u06A9\u0631\u06CC\u06BA \u0627\u0648\u0631 \u0627\u0633\u0644\u0627\u0645\u06CC \u0648 \u0639\u0644\u0645\u06CC \u0633\u0641\u0631 \u0645\u06CC\u06BA \u06C1\u0645\u0627\u0631\u06D2 \u0633\u0627\u062A\u06BE \u0634\u0627\u0645\u0644 \u06C1\u0648\u06BA</p>
        <h2 class="cta-title">HNS TV Family ka <span class="text-gradient">Hissa Banein</span></h2>
        <p class="cta-meta"><span>${icon("users")} ${esc(state.channel.subscribers || "")}+ subscribers</span><span>${icon("bell")} Bell icon dabayein \u2014 nayi video ki notification paayein</span></p>
      </div>
      ${subscribeBtn("Subscribe \u2014 It's Free", "btn-lg")}
    </div>
  </div></div>`;
  }
  function askBox(v) {
    const cloud = backend.mode === "firebase";
    return `<section class="card ask" data-ask="${esc(v.id)}" data-kind="${esc(v.kind)}" data-cloud="${cloud ? 1 : 0}">
    <div class="ask-head">
      <span class="ask-icon">${icon("message-circle")}</span>
      <div>
        <h3>Apna Sawal Poochein</h3>
        <p>${cloud ? "Is video ke baare mein sawal likhein \u2014 HNS TV team in sha Allah yahin jawab degi." : "Sawal likhein \u2014 hum copy kar ke YouTube video khol denge, wahan comment mein paste kar dein."}</p>
      </div>
    </div>
    <form class="ask-form">
      ${state.user ? `<input name="name" value="${esc(state.user.name)}" readonly title="Sawal aap ke account ke naam se jayega">` : `<input name="name" maxlength="60" placeholder="Aap ka naam (optional)" autocomplete="name">`}
      <input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <textarea name="question" dir="auto" rows="3" maxlength="1000" placeholder="Apna sawal yahan likhein\u2026 / \u0627\u067E\u0646\u0627 \u0633\u0648\u0627\u0644 \u06CC\u06C1\u0627\u06BA \u0644\u06A9\u06BE\u06CC\u06BA" required></textarea>
      <button type="submit" class="btn btn-navy">${icon("send")} ${cloud ? "Sawal Bhejein" : "Copy & YouTube par Bhejein"}</button>
    </form>
    ${cloud ? `<div class="qa-list" aria-live="polite"><p class="muted small">Sawalat load ho rahe hain\u2026</p></div>` : `<p class="ask-note">\u{1F4AC} Aap ka sawal YouTube video ke comment mein jayega \u2014 HNS TV team wahin jawab deti hai.</p>`}
  </section>`;
  }
  function qaItem(q) {
    const name = q.name || "Guest";
    return `<article class="qa">
    <p class="qa-head"><span class="qa-avatar">${esc(name.trim().charAt(0) || "G")}</span><span class="qa-name">${esc(name)}</span><span class="qa-time">${timeAgo(q.created_at)}</span></p>
    <p class="qa-text" dir="auto">${esc(q.question)}</p>
    ${q.answer ? `<div class="qa-answer"><p class="qa-answer-label">${icon("check")} HNS TV ka jawab</p><p class="qa-text" dir="auto">${esc(q.answer)}</p></div>` : `<p class="qa-pending">Jawab ka intezar hai\u2026</p>`}
  </article>`;
  }
  function mountAsk(root) {
    const box = root.querySelector("[data-ask]");
    if (!box) return;
    const vid = box.dataset.ask;
    const kind = box.dataset.kind;
    const cloud = box.dataset.cloud === "1";
    const list = box.querySelector(".qa-list");
    const form = box.querySelector("form");
    const button = form.querySelector("button[type=submit]");
    let items = [];
    const draw = () => {
      if (!list) return;
      list.innerHTML = items.length ? `<p class="qa-list-title">Sawalat (${items.length})</p>${items.map(qaItem).join("")}` : `<p class="muted small">Abhi tak koi sawal nahi \u2014 pehla sawal aap poochein!</p>`;
    };
    if (cloud) {
      backend.questions.list(vid).then((rows) => {
        items = rows;
        draw();
      }).catch(() => {
        if (list) list.innerHTML = `<p class="muted small">Sawalat load nahi ho sake.</p>`;
      });
    }
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const question = String(fd.get("question") || "").trim();
      const name = String(fd.get("name") || "").trim();
      if (!question || fd.get("website")) return;
      if (cloud) {
        if (!state.user) {
          toast("Sawal poochne ke liye pehle login karein");
          return;
        }
        button.disabled = true;
        try {
          const q = await backend.questions.add(vid, question);
          form.reset();
          items = [q, ...items];
          draw();
          toast("Shukriya! Aap ka sawal bhej diya gaya \u2705");
        } catch (err) {
          toast(`\u26A0\uFE0F ${err.message}`);
        } finally {
          button.disabled = false;
        }
      } else {
        await copyText(`${question}${name ? `
\u2014 ${name}` : ""}`, "Sawal copy ho gaya \u2705 \u2014 YouTube comment mein paste karein");
        openExternal(ytUrl({ id: vid, kind }));
        form.reset();
      }
    });
  }
  var ytApi = null;
  function loadYouTubeApi() {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (ytApi) return ytApi;
    ytApi = new Promise((resolve) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prev) prev();
        resolve(window.YT);
      };
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.async = true;
      document.head.appendChild(s);
    });
    return ytApi;
  }
  var PLAYER_ERRORS = {
    2: "Video ka pata ghalat hai.",
    5: "Is browser mein yeh video nahi chal saki.",
    100: "Yeh video YouTube par mojood nahi (private ya delete ho chuki hai).",
    101: "Channel ne is video ko sirf YouTube par dekhne ki ijazat di hai.",
    150: "Channel ne is video ko sirf YouTube par dekhne ki ijazat di hai.",
    153: "Yeh video yahan nahi chal saki \u2014 YouTube par dekhein."
  };
  function playerFallback(videoId, kind = "video", message = "") {
    return `<div class="player-fallback">
    ${img([thumb(videoId, "hq")], "", "pf-bg")}
    <div class="pf-box">
      ${icon("circle-alert")}
      <p>${esc(message || "Yeh video yahan nahi chal saki.")}</p>
      <a class="btn btn-red" href="${ytUrl({ id: videoId, kind })}" target="_blank" rel="noopener">${icon("youtube")} YouTube par dekhein</a>
    </div>
  </div>`;
  }
  function mountPlayer(el, videoId, { title = "HNS TV video", onEnded, onPlay, kind = "video", embed = true } = {}) {
    if (!el) return () => {
    };
    if (embed === false) {
      el.innerHTML = playerFallback(videoId, kind, PLAYER_ERRORS[101]);
      return () => {
      };
    }
    let player = null;
    let stopped = false;
    const destroy = () => {
      try {
        if (player && player.destroy) player.destroy();
      } catch {
      }
      player = null;
    };
    const fail = (code) => {
      if (stopped) return;
      stopped = true;
      destroy();
      el.innerHTML = playerFallback(videoId, kind, PLAYER_ERRORS[code]);
    };
    const fallback = () => {
      if (stopped || player) return;
      el.innerHTML = `<iframe src="${embedUrl(videoId)}" title="${esc(title)}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    };
    const timer = setTimeout(fallback, 7e3);
    loadYouTubeApi().then((YT) => {
      if (stopped || el.querySelector("iframe")) return;
      clearTimeout(timer);
      const host = document.createElement("div");
      el.innerHTML = "";
      el.appendChild(host);
      const playerVars = { autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1 };
      if (/^https?:$/.test(location.protocol)) playerVars.origin = location.origin;
      player = new YT.Player(host, {
        videoId,
        width: "100%",
        height: "100%",
        playerVars,
        events: {
          onStateChange: (e) => {
            if (e.data === 0 && onEnded) onEnded();
            if (e.data === 1 && onPlay) onPlay();
          },
          onError: (e) => setTimeout(() => fail(e.data), 0)
        }
      });
    });
    return () => {
      stopped = true;
      clearTimeout(timer);
      destroy();
    };
  }
  var sh = { ids: [], index: 0, open: false };
  function openShorts(ids, index = 0) {
    if (!ids.length) return;
    sh.ids = ids;
    sh.index = Math.min(Math.max(index, 0), ids.length - 1);
    sh.open = true;
    document.body.classList.add("no-scroll");
    drawShort();
  }
  function closeShorts() {
    const m = document.getElementById("shorts-modal");
    if (!m || !sh.open) return;
    sh.open = false;
    m.hidden = true;
    m.innerHTML = "";
    document.body.classList.remove("no-scroll");
  }
  function stepShort(d) {
    const i = Math.min(Math.max(sh.index + d, 0), sh.ids.length - 1);
    if (i !== sh.index) {
      sh.index = i;
      drawShort();
    }
  }
  function drawShort() {
    const m = document.getElementById("shorts-modal");
    if (!m) return;
    const id = sh.ids[sh.index];
    const v = state.map.get(id) || { id, kind: "short", views: 0 };
    const title = titleOf(v);
    const url = ytUrl({ id, kind: "short" });
    watched.add(id);
    m.hidden = false;
    m.innerHTML = `<button type="button" class="sm-close" data-sm="close" aria-label="Close">${icon("x")}</button>
    <div class="sm-wrap" data-sm="backdrop">
      <div class="sm-box">
        <div class="sm-video">${v.embed === false ? playerFallback(id, "short", PLAYER_ERRORS[101]) : `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1&loop=1&playlist=${id}" title="${esc(title)}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`}</div>
        <div class="sm-info">
          <p dir="auto" class="clamp-2">${esc(title)}</p>
          <div class="sm-row">
            <span>${icon("eye")} ${formatViews(v.views)} \xB7 ${sh.index + 1}/${sh.ids.length}</span>
            <div class="sm-actions">${shareButtons(url, title, true)}<a class="btn btn-red btn-round" href="${url}" target="_blank" rel="noopener" title="YouTube par dekhein">${icon("youtube")}</a></div>
          </div>
        </div>
      </div>
      <div class="sm-nav">
        <button type="button" data-sm="prev" aria-label="Pichla short"${sh.index === 0 ? " disabled" : ""}>${icon("chevron-up")}</button>
        <button type="button" data-sm="next" aria-label="Agla short"${sh.index === sh.ids.length - 1 ? " disabled" : ""}>${icon("chevron-down")}</button>
      </div>
    </div>
    <p class="sm-hint">Upar / neeche swipe karein \u2014 agla / pichla short</p>`;
  }
  function setupShortsModal() {
    const m = document.getElementById("shorts-modal");
    if (!m) return;
    m.addEventListener("click", (e) => {
      const b = e.target.closest("[data-sm]");
      if (!b) return;
      const a = b.dataset.sm;
      if (a === "close") closeShorts();
      else if (a === "prev") stepShort(-1);
      else if (a === "next") stepShort(1);
      else if (a === "backdrop" && e.target === b) closeShorts();
    });
    document.addEventListener("keydown", (e) => {
      if (!sh.open) return;
      if (e.key === "Escape") closeShorts();
      if (e.key === "ArrowDown" || e.key === "ArrowRight") stepShort(1);
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") stepShort(-1);
    });
    let y0 = null;
    m.addEventListener("touchstart", (e) => y0 = e.touches[0].clientY, { passive: true });
    m.addEventListener("touchend", (e) => {
      if (y0 === null) return;
      const dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dy) > 60) stepShort(dy < 0 ? 1 : -1);
      y0 = null;
    });
  }
  function channelHeader(active = "/") {
    const c = state.channel;
    const tabs = [["/", "Home"], ["/videos", "Videos"], ["/shorts", "Shorts"], ["/live", "Live"], ["/series", "Playlists"], ["/posts", "Posts"]];
    return `<section class="card ytc">
    <a class="ytc-banner" href="${links.channel}" target="_blank" rel="noopener">${img([state.images.banner], "HNS TV channel banner")}</a>
    <div class="ytc-body">
      ${img([state.images.logo], "HNS TV", "ytc-avatar")}
      <div class="ytc-info">
        <h2 class="ytc-name">${esc(c.title || "HNS TV")}</h2>
        <p class="ytc-meta"><b>${esc(c.handle || "@HNStvIslamic")}</b><span>\u2022</span>${esc(c.subscribers || "")} subscribers<span>\u2022</span>${c.videos_count || state.videos.length} videos</p>
        <p class="ytc-desc" dir="rtl">${SITE.tagline} \u2014 ${SITE.motto}</p>
        <div class="ytc-actions">
          ${subscribeBtn("Subscribe")}
          <a class="btn btn-soft" href="${links.channel}" target="_blank" rel="noopener">${icon("youtube", "red")} YouTube par kholein</a>
        </div>
      </div>
    </div>
    <nav class="ytc-tabs no-scrollbar" aria-label="Channel tabs">${tabs.map(([p, l]) => `<a href="${href(p)}"${p === active ? ' class="active"' : ""}>${l}</a>`).join("")}</nav>
  </section>`;
  }
  var videoLink = (v) => href(v.kind === "short" ? `/shorts?v=${v.id}` : `/watch/${v.id}`);
  function linkify(text) {
    return esc(text).replace(/https?:\/\/[^\s<]+/g, (url) => {
      const id = (url.match(/(?:youtu\.be\/|[?&;]v=|\/shorts\/)([\w-]{11})/) || [])[1];
      const v = id && state.map.get(id);
      if (v) return `<a class="post-link" href="${videoLink(v)}">\u25B6 Video dekhein</a>`;
      return `<a class="post-link" href="${url}" target="_blank" rel="noopener">${url.length > 48 ? `${url.slice(0, 45)}\u2026` : url}</a>`;
    });
  }
  function postCard(p) {
    const text = p.text || "";
    const long = text.length > 360;
    const vids = (p.video_ids || []).map((id) => state.map.get(id)).filter(Boolean);
    const imgs = (p.images || []).slice(0, 4);
    return `<article class="card post">
    <header class="post-head">
      ${img([state.images.logo], "HNS TV", "post-avatar")}
      <div><b>${esc(state.channel.title || "HNS TV")}</b><span>${esc(p.published || timeAgo(p.date))}</span></div>
    </header>
    ${text ? `<div class="post-text${long ? " clamp-8" : ""}${hasUrdu(text) ? " is-urdu" : ""}" dir="auto">${linkify(text)}</div>${long ? `<button type="button" class="more-btn" data-action="post-more">Mazeed parhein</button>` : ""}` : ""}
    ${imgs.length ? `<div class="post-images n${imgs.length}">${imgs.map((u) => `<a href="${esc(u.replace(/=s\d+/, "=s1600"))}" target="_blank" rel="noopener">${img([u], "Post ki tasveer")}</a>`).join("")}</div>` : ""}
    ${vids.length ? `<div class="post-videos">${vids.map((v) => videoRow(v, videoLink(v))).join("")}</div>` : ""}
    <footer class="post-foot">
      <span>${icon("thumbs-up")} ${p.votes || 0}</span>
      <a href="https://www.youtube.com/post/${encodeURIComponent(p.id)}" target="_blank" rel="noopener">${icon("message-circle")} YouTube par dekhein</a>
    </footer>
  </article>`;
  }
  function installBannerHTML() {
    const apk = !!state.apk && device.android;
    return `${img([state.images.logo], "", "ib-logo")}
    <div class="ib-text"><b>HNS TV App</b><span>${apk ? "APK install karein \u2014 mobile app, bilkul free" : "Mobile par app ki tarah chalayein \u2014 free"}</span></div>
    <button type="button" class="btn btn-red btn-sm" data-action="${apk ? "download-apk" : "install-app"}">${icon("download")} Install</button>
    <button type="button" class="ib-close" data-action="dismiss-install" aria-label="Band karein">${icon("x")}</button>`;
  }
  function appInstallSection() {
    const apk = !!state.apk && state.shell === "web";
    const android = device.android || !device.ios && !device.mobile;
    const qr = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(siteUrl("/about#install"))}`;
    return `<section class="section install-section" id="install" data-web-only><div class="container">
    <div class="install-card pattern">
      <div class="install-left">
        ${img([state.images.logo], "HNS TV", "install-logo")}
        <p class="eyebrow">\u{1F4F1} HNS TV Mobile App</p>
        <h2>App <span class="text-gradient">Install</span> Karein</h2>
        <p class="install-sub">Website ko apne mobile mein app ki tarah rakhein \u2014 home screen par HNS TV ka icon, full screen, nayi videos khud. Bilkul free.</p>
        <div class="install-actions">
          ${apk && android ? `<button type="button" class="btn btn-gradient btn-lg install-main" data-action="download-apk">${icon("download")} App Install Karein (APK)</button>` : device.ios ? `<a class="btn btn-gradient btn-lg install-main" href="${href("/app")}">${icon("square-plus")} iPhone par Install (Add to Home Screen)</a>` : `<button type="button" class="btn btn-gradient btn-lg install-main" data-action="install-app">${icon("download")} App Install Karein</button>`}
          <a class="btn btn-ghost" href="${href("/app")}">${icon("info")} Doosre tareeqe</a>
        </div>
        ${apk && android ? `<ol class="steps install-steps">
          <li>Button dabayein \u2014 <b>HNS-TV.apk</b> download hogi (${state.apkSize || "~450 KB"})</li>
          <li>Download hone par notification / Downloads mein <b>HNS-TV.apk</b> par tap karein</li>
          <li>Mobile poochay to <b>"Allow from this source"</b> (Unknown apps) ON karein \u2192 <b>Install</b> \u2192 <b>Open</b> \u2705</li>
        </ol>` : device.ios ? `<p class="install-note">iPhone par APK nahi chalti \u2014 Safari mein <b>Share \u2B06\uFE0F \u2192 Add to Home Screen</b> se app banti hai (bilkul waisi hi).</p>` : ""}
      </div>
      <div class="install-right">
        <div class="install-qr"><img src="${qr}" alt="QR code" loading="lazy" referrerpolicy="no-referrer"><p>Computer par hain? Mobile ke camera se scan karein \u2014 yahi page mobile par khulega, wahan se install kar lein.</p></div>
      </div>
    </div>
  </div></section>`;
  }
  function appPromo() {
    return `<div class="container" data-web-only><a class="app-promo" href="${href("/app")}">
    <span class="app-promo-icon">${icon("smartphone")}</span>
    <span class="app-promo-text"><b>HNS TV App \u2014 ab aap ke mobile mein \u{1F4F1}</b><span>Ek tap mein install: home screen par icon, full screen, bilkul free${state.apk ? " \u2022 Android APK bhi mojood" : ""}</span></span>
    <span class="btn btn-gradient">${icon("download")} Install</span>
  </a></div>`;
  }

  // js/auth.js
  var PROTECTED = { videos: "Videos", shorts: "Shorts", series: "Playlists (Series)", live: "Live TV", watch: "Video" };
  var listeners2 = /* @__PURE__ */ new Set();
  var onAuthChange = (fn) => (listeners2.add(fn), () => listeners2.delete(fn));
  var emit2 = () => listeners2.forEach((fn) => fn(state.user));
  var isLoggedIn = () => !!state.user;
  function setUser(user) {
    state.user = user || null;
    emit2();
  }
  function safeNext(value) {
    const v = String(value || "").trim();
    return v.startsWith("/") && !v.startsWith("//") && !/[\\\s]/.test(v) ? v : "/";
  }
  var sectionOf = (path) => PROTECTED[String(path || "").split("?")[0].split("/")[1] || ""] || "";
  function requireLogin(next) {
    navigate(`/login?next=${encodeURIComponent(safeNext(next))}`);
  }
  function passwordError(password, confirm2, email = "") {
    if (password.length < 8) return "Password kam az kam 8 huroof ka hona chahiye";
    if (password.length > 128) return "Password 128 huroof se chhota rakhein";
    if (email && password.toLowerCase() === email.toLowerCase()) return "Password email jaisa nahi ho sakta";
    if (confirm2 !== void 0 && password !== confirm2) return "Dono password aik jaise nahi hain";
    return "";
  }
  async function initAuth() {
    await backend.ready;
    state.user = backend.auth.current();
    backend.auth.onChange((u) => {
      const was = state.user ? `${state.user.id}:${state.user.admin ? 1 : 0}` : "";
      state.user = u;
      if ((u ? `${u.id}:${u.admin ? 1 : 0}` : "") !== was) emit2();
    });
    emit2();
  }
  async function logout() {
    try {
      await backend.auth.logout();
    } catch {
    }
    setUser(null);
    toast("Aap logout ho gaye \u2014 phir milenge!");
  }
  var PROMO = [
    ["video", "Saari videos, shorts aur mukammal series"],
    ["radio", "Live Islamic Q&A aur bayanat"],
    ["message-circle", "Har video ke neeche apna sawal poochein"],
    ["shield-check", "Bilkul free \u2014 koi fees nahi"]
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
  var lockNotice = (next) => {
    const section = sectionOf(next);
    return section ? `<div class="auth-notice">${icon("lock")}<span><b>${esc(section)}</b> dekhne ke liye pehle login karein ya free account banayein.</span></div>` : "";
  };
  var alreadyIn = (next) => ({
    title: "Aap login hain \u2503 HNS TV",
    html: shell({
      icon: "circle-check",
      title: "Aap pehle se login hain",
      subtitle: `${esc(state.user.name)} (${esc(state.user.email)})`,
      form: `<div class="auth-form"><a class="btn btn-red btn-lg" href="${href(safeNext(next))}">Jari rakhein ${icon("arrow-right")}</a><button type="button" class="btn btn-soft btn-lg" data-action="logout">${icon("log-out")} Logout</button></div>`
    })
  });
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
      button.innerHTML = `<span class="auth-spinner"></span> Thehrein\u2026`;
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
  function loginPage(query) {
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
      foot: `<p class="auth-foot">Account nahi hai? <a class="auth-link" href="${href(`/signup?next=${encodeURIComponent(next)}`)}">Free account banayein</a></p>`
    });
    return {
      title: "Login \u2503 HNS TV",
      html,
      mount(root) {
        bindForm(root, {
          validate: (d) => !validEmail(d.email) ? "Sahi email address likhein" : !d.password ? "Password likhein" : "",
          submit: (d) => backend.auth.login({ email: d.email, password: d.password }),
          done: (user) => {
            setUser(user);
            toast(`Khush aamdeed, ${user.name}!`);
            navigate(next);
          }
        });
      }
    };
  }
  function signupPage(query) {
    const next = safeNext(query.get("next"));
    if (isLoggedIn()) return alreadyIn(next);
    const html = shell({
      icon: "user-plus",
      title: "Create Account",
      subtitle: "Free account banayein \u2014 saari videos, shorts, series aur live TV",
      notice: lockNotice(next),
      form: `<form class="auth-form" novalidate>
      ${field({ label: "Full Name", name: "name", placeholder: "Aap ka poora naam", autocomplete: "name" })}
      ${field({ label: "Email Address", name: "email", type: "email", placeholder: "aap@example.com", autocomplete: "email" })}
      ${field({ label: "Password", name: "password", type: "password", placeholder: "Kam az kam 8 huroof", autocomplete: "new-password", hint: "Kam az kam 8 huroof \u2014 huroof aur numbers mila kar rakhein" })}
      ${field({ label: "Confirm Password", name: "confirm", type: "password", placeholder: "Wahi password dobara", autocomplete: "new-password" })}
      <div class="auth-error" role="alert" hidden></div>
      <button type="submit" class="btn btn-red btn-lg">${icon("user-plus")} Create Account</button>
      <p class="auth-terms">Account bana kar aap HNS TV ki rehnuma hidayaat se ittefaq karte hain. Aap ki maloomat kisi se share nahi ki jati.</p>
    </form>`,
      foot: `<p class="auth-foot">Pehle se account hai? <a class="auth-link" href="${href(`/login?next=${encodeURIComponent(next)}`)}">Login karein</a></p>`
    });
    return {
      title: "Create Account \u2503 HNS TV",
      html,
      mount(root) {
        bindForm(root, {
          validate: (d) => d.name.length < 2 || d.name.length > 60 ? "Poora naam likhein (2 se 60 huroof)" : !validEmail(d.email) ? "Sahi email address likhein" : passwordError(d.password, d.confirm, d.email),
          submit: (d) => backend.auth.signup({ name: d.name, email: d.email, password: d.password }),
          done: (user) => {
            setUser(user);
            toast("Account ban gaya \u2014 khush aamdeed! \u2705");
            navigate(next);
          }
        });
      }
    };
  }
  function forgotPage() {
    const html = shell({
      icon: "key-round",
      title: "Forgot Password",
      subtitle: "Apna email likhein \u2014 hum password reset ka tareeqa bhejenge",
      form: `<form class="auth-form" novalidate>
      ${field({ label: "Email Address", name: "email", type: "email", placeholder: "aap@example.com", autocomplete: "email" })}
      <div class="auth-error" role="alert" hidden></div>
      <button type="submit" class="btn btn-red btn-lg">${icon("mail")} Reset Link Bhejein</button>
    </form>
    <div class="auth-result" hidden></div>`,
      foot: `<p class="auth-foot"><a class="auth-link" href="${href("/login")}">\u2190 Login par wapas</a></p>`
    });
    return {
      title: "Forgot Password \u2503 HNS TV",
      html,
      mount(root) {
        const result = root.querySelector(".auth-result");
        bindForm(root, {
          validate: (d) => !validEmail(d.email) ? "Sahi email address likhein" : "",
          submit: (d) => backend.auth.forgot(d.email),
          done: (res, d) => {
            root.querySelector("form.auth-form").hidden = true;
            result.hidden = false;
            if (res.via === "local") {
              result.innerHTML = res.demo ? `<div class="auth-ok">\u2705 Account mil gaya \u2014 neeche naya password rakh lein.</div>
                 <form class="auth-form" novalidate data-demo-reset>
                   ${field({ label: "Email Address", name: "email", type: "email", value: d.email, autocomplete: "email" })}
                   ${field({ label: "Naya Password", name: "password", type: "password", placeholder: "Kam az kam 8 huroof", autocomplete: "new-password" })}
                   ${field({ label: "Confirm Password", name: "confirm", type: "password", placeholder: "Wahi password dobara", autocomplete: "new-password" })}
                   <div class="auth-error" role="alert" hidden></div>
                   <button type="submit" class="btn btn-red btn-lg">${icon("key-round")} Password Set Karein</button>
                 </form>` : `<div class="auth-notice">${icon("circle-alert")}<span>${esc(res.message)} <a class="auth-link" href="${href("/signup")}">Naya account banayein</a></span></div>`;
              if (res.demo) {
                bindForm(result, {
                  validate: (x) => !validEmail(x.email) ? "Sahi email address likhein" : passwordError(x.password, x.confirm, x.email),
                  submit: (x) => backend.auth.resetLocal(x.email, x.password),
                  done: (user) => {
                    setUser(user);
                    toast("Naya password set ho gaya \u2705");
                    navigate("/");
                  }
                });
              }
            } else {
              result.innerHTML = `<div class="auth-ok">${icon("mail")} ${esc(res.message)}</div><p class="auth-hint">Link ${res.via === "email" ? "60 minute" : "mehdood waqt"} tak chalta hai. Email na aaye to spam folder dekhein ya HNS TV se raabta karein.</p>`;
            }
          }
        });
      }
    };
  }
  function resetPage() {
    return {
      title: "Reset Password \u2503 HNS TV",
      html: shell({
        icon: "key-round",
        title: "Password reset",
        subtitle: "Reset ka link aap ke email par aata hai \u2014 us link se naya password rakhein.",
        form: `<div class="auth-form"><a class="btn btn-red btn-lg" href="${href("/forgot-password")}">${icon("mail")} Reset link mangwayein</a></div>`,
        foot: `<p class="auth-foot"><a class="auth-link" href="${href("/login")}">\u2190 Login par wapas</a></p>`
      })
    };
  }
  var initialOf = (name) => (String(name || "?").trim().charAt(0) || "?").toUpperCase();
  function updateAuthUI() {
    const u = state.user;
    const slot = document.getElementById("auth-slot");
    if (slot) {
      slot.innerHTML = u ? `<button type="button" class="auth-avatar" data-action="auth-menu" aria-haspopup="true" aria-expanded="false" title="${esc(u.name)}">${esc(initialOf(u.name))}</button>
         <div class="card auth-menu" id="auth-menu" hidden>
           <p class="auth-menu-name">${esc(u.name)}</p>
           <p class="auth-menu-email">${esc(u.email)}</p>
           <a href="${href("/my-list")}">${icon("bookmark")} Meri List</a>
           <button type="button" data-action="logout">${icon("log-out")} Logout</button>
         </div>` : `<a href="${href("/login")}" class="btn btn-outline auth-login">${icon("log-in")} Login</a>`;
    }
    const drawer = document.getElementById("drawer-auth");
    if (drawer) {
      drawer.innerHTML = u ? `<div class="drawer-user">
           <span class="auth-avatar">${esc(initialOf(u.name))}</span>
           <div><b>${esc(u.name)}</b><span>${esc(u.email)}</span></div>
           <button type="button" class="btn btn-ghost btn-sm" data-action="logout">${icon("log-out")} Logout</button>
         </div>` : `<div class="drawer-guest">
           <a class="btn btn-red" href="${href("/login")}">${icon("log-in")} Login</a>
           <a class="btn btn-ghost" href="${href("/signup")}">${icon("user-plus")} Sign Up</a>
         </div>`;
    }
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const locked = !u && !!PROTECTED[(a.dataset.nav || "").split("/")[1] || ""];
      const lock = a.querySelector(".nav-lock");
      if (locked && !lock) a.insertAdjacentHTML("beforeend", `<span class="nav-lock" aria-label="Login zaroori">${icon("lock")}</span>`);
      if (!locked && lock) lock.remove();
    });
    document.body.classList.toggle("logged-in", !!u);
  }
  function closeAuthMenu() {
    const m = document.getElementById("auth-menu");
    if (m && !m.hidden) {
      m.hidden = true;
      const b = document.querySelector('[data-action="auth-menu"]');
      if (b) b.setAttribute("aria-expanded", "false");
    }
  }
  function toggleAuthMenu() {
    const m = document.getElementById("auth-menu");
    if (!m) return;
    m.hidden = !m.hidden;
    const b = document.querySelector('[data-action="auth-menu"]');
    if (b) b.setAttribute("aria-expanded", String(!m.hidden));
  }
  function togglePassword(btn) {
    const input = btn.parentElement.querySelector("input");
    if (!input) return;
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    btn.innerHTML = icon(show ? "eye-off" : "eye");
    input.focus();
  }

  // js/courses.js
  var pay = () => state.payment || {};
  var digits = (s) => String(s || "").replace(/\D/g, "");
  var prettyNumber = (n) => {
    let d = digits(n);
    if (d.length === 12 && d.startsWith("92")) d = `0${d.slice(2)}`;
    return d.length === 11 ? `${d.slice(0, 4)} ${d.slice(4)}` : String(n || "");
  };
  var waNumber = () => digits(pay().whatsapp) || (digits(pay().number).startsWith("0") ? `92${digits(pay().number).slice(1)}` : digits(pay().number));
  function easypaisaLink() {
    const p = pay();
    const pkg = p.android_package || "pk.com.telenor.phoenix";
    if (device.android) {
      const fallback = encodeURIComponent(`https://play.google.com/store/apps/details?id=${pkg}`);
      return `intent://pay#Intent;scheme=easypaisa;package=${pkg};S.browser_fallback_url=${fallback};end`;
    }
    if (device.ios) return `https://apps.apple.com/pk/app/id${p.ios_app_id || "1227725092"}`;
    return "https://easypaisa.com.pk/";
  }
  var whatsappLink = (text) => `https://wa.me/${waNumber()}?text=${encodeURIComponent(text)}`;
  var paidBadge = () => `<span class="badge-paid">${icon("lock")} Paid Videos</span>`;
  function courseCard(c) {
    const owned = isOwned(c.slug);
    const count = c.count || (c.titles || []).length;
    const link = href(owned ? `/courses/${c.slug}` : `/pay/${c.slug}`);
    return `<a class="card series-card course-card${owned ? " owned" : ""}" href="${link}">
    <div class="thumb course-thumb">
      <span class="course-emoji">${c.emoji || "\u{1F393}"}</span>
      <div class="series-count">${icon("list-video")}<b>${count}</b><span>Videos</span></div>
      ${owned ? `<span class="free-tag owned-tag">${icon("circle-check")} Kharida hua</span>` : `<span class="free-tag paid-tag">${icon("lock")} Paid Videos</span>`}
      <span class="course-price">${formatPrice(c)}</span>
    </div>
    <div class="series-body">
      <p class="series-urdu"><span>${c.emoji || "\u{1F393}"}</span><span class="naskh">${esc(c.urdu || "")}</span></p>
      <h3 class="series-title clamp-2">${esc(c.name)}</h3>
      <p class="series-desc clamp-3" dir="auto">${esc(c.description || `${c.name} \u2014 mukammal course. Fees ${formatPrice(c)} Easypaisa se bhejein aur course khol lein.`)}</p>
      <div class="series-foot">
        <span>${icon("video")} ${count} videos</span>
        <span class="course-foot-price">${formatPrice(c)}</span>
        <span class="series-go">${owned ? `Dekhein ${icon("arrow-right")}` : `${icon("smartphone")} Easypaisa`}</span>
      </div>
    </div>
  </a>`;
  }
  function paidFolderSection() {
    if (!state.courses.length) return "";
    return `<section class="section" id="paid-videos"><div class="container">
    <div class="folder">
      <div class="folder-tab">${icon("lock")} <span>Paid Videos</span><small>Private / Unlisted courses</small></div>
      <div class="folder-body">
        ${sectionHeader({ title: "\u{1F4C1} Paid", highlight: "Courses", subtitle: "Fees Easypaisa se bhejein \u2014 tasdeeq ke baad course khul jata hai", action: `<a class="view-all" href="${href("/courses")}">Sab Courses <span aria-hidden="true">\u2192</span></a>` })}
        <div class="grid grid-series">${state.courses.map(courseCard).join("")}</div>
      </div>
    </div>
  </div></section>`;
  }
  function coursesPage() {
    const p = pay();
    const html = `
    ${pageHero("\u{1F4C1} Paid Videos", `Paid <span class="text-gradient">Courses</span>`, `Yeh courses free nahi \u2014 fees <b>Easypaisa ${esc(prettyNumber(p.number))}</b> par bhejein, tasdeeq ke baad course aap ke account mein khul jata hai.`)}
    <div class="container mt-8">
      ${state.courses.length ? `<div class="folder"><div class="folder-tab">${icon("lock")} <span>Paid Videos</span><small>${state.courses.length} courses</small></div><div class="folder-body"><div class="grid grid-series">${state.courses.map(courseCard).join("")}</div></div></div>` : emptyState("\u{1F4C1}", "Abhi koi paid course nahi", "Jab channel par paid course aayega, woh yahan nazar aayega.")}
      <div class="how-pay card">
        <h2>${icon("smartphone", "red")} Kaise kharidein?</h2>
        <ol class="steps">
          <li>Course par tap karein \u2014 Easypaisa payment page khulega</li>
          <li>Easypaisa app mein <b>Send Money \u2192 Mobile Account</b> \u2192 <b>${esc(prettyNumber(p.number))}</b> (${esc(p.title || "HNS TV")}) \u2192 fees bhejein</li>
          <li>Payment ke baad <b>"Maine pay kar diya"</b> form mein Transaction ID likhein \u2014 ya WhatsApp <b>${esc(prettyNumber(p.whatsapp || p.number))}</b> par screenshot bhejein</li>
          <li>HNS TV team tasdeeq karegi \u2014 course aap ke account mein khul jayega \u2705</li>
        </ol>
      </div>
    </div>`;
    return { title: "Paid Courses \u2503 HNS TV", html };
  }
  function payPage(slug) {
    const c = findCourse(slug);
    if (!c) return notFound();
    if (isOwned(c.slug)) return coursePage(slug, new URLSearchParams());
    const p = pay();
    const count = c.count || (c.titles || []).length;
    const price = formatPrice(c);
    const cloud = backend.mode === "firebase";
    const waText = `Assalam o Alaikum HNS TV,
Maine "${c.name}" ki fees ${price} Easypaisa (${prettyNumber(p.number)}) par bhej di hai.
Mera naam: ${state.user ? state.user.name : "____"}
Mera email (website account): ${state.user ? state.user.email : "____"}
Transaction ID: ____
Screenshot neeche hai \u{1F447}`;
    const html = `
    <div class="breadcrumb"><div class="container"><a href="${href("/")}">Home</a><span>/</span><a href="${href("/courses")}">Paid Courses</a><span>/</span><b>${esc(c.name)}</b></div></div>
    <div class="container pay-layout mt-6">
      <div class="main-col">
        <!-- Course info -->
        <div class="panel course-head">
          <span class="course-emoji-big">${c.emoji || "\u{1F393}"}</span>
          <div class="course-head-text">
            <div class="tags">${paidBadge()}<span class="tag">${count} videos</span>${c.status === "private" ? `<span class="tag">${icon("clock")} Videos jald available</span>` : ""}</div>
            <h1 class="watch-title">${esc(c.name)}</h1>
            <p class="naskh course-urdu" dir="rtl">${esc(c.urdu || "")}</p>
            <p class="course-price-big">${price} <small>\u2014 ek dafa fees, hamesha ke liye access</small></p>
          </div>
        </div>

        <!-- \u{1F4B3} Easypaisa -->
        <div class="panel ep-card">
          <div class="ep-head">
            <span class="ep-logo">easypaisa</span>
            <div><h2>Easypaisa se Payment</h2><p>Mobile Account par <b>${price}</b> bhejein</p></div>
          </div>
          <!-- Easypaisa number \u2014 bara aur numaya, theek neeche seedhe Easypaisa + WhatsApp button -->
          <div class="ep-number-box">
            <span class="ep-number-label">${icon("smartphone")} Easypaisa Mobile Account</span>
            <b class="ep-number-big" dir="ltr">${esc(prettyNumber(p.number))}</b>
            <span class="ep-number-title">${esc(p.title || "HNS TV")} \u2022 ${price}</span>
            <div class="ep-direct">
              <a class="btn btn-white btn-lg" href="${esc(easypaisaLink())}" target="_blank" rel="noopener" data-ep-open>${icon("smartphone")} Easypaisa</a>
              <a class="btn btn-wa btn-lg" href="${esc(whatsappLink(waText))}" target="_blank" rel="noopener">${icon("whatsapp")} WhatsApp</a>
            </div>
            <button type="button" class="ep-copy" data-action="copy" data-url="${esc(digits(p.number))}" data-toast="Easypaisa number copy ho gaya \u2705">${icon("copy")} <span>Number copy karein</span></button>
          </div>
          <div class="ep-details">
            <div class="ep-row"><span>Amount</span><b class="ep-amount">${price}</b><button type="button" class="btn btn-soft btn-sm" data-action="copy" data-url="${c.price}" data-toast="Raqam copy ho gayi \u2705">${icon("copy")} <span>Copy</span></button></div>
            <div class="ep-row ep-row-wa"><span>WhatsApp</span><b dir="ltr">${esc(prettyNumber(p.whatsapp || p.number))}</b><a class="btn btn-wa btn-sm" href="${esc(whatsappLink(waText))}" target="_blank" rel="noopener">${icon("whatsapp")} <span>Screenshot bhejein</span></a></div>
            <ol class="steps ep-steps">
              <li>Easypaisa app \u2192 <b>Send Money</b> \u2192 <b>Mobile Account</b></li>
              <li>Number <b>${esc(prettyNumber(p.number))}</b> (${esc(p.title || "HNS TV")}) aur raqam <b>${price}</b> likh kar bhejein</li>
              <li>Receipt ka <b>Transaction ID (TID)</b> neeche form mein likhein \u2014 ya WhatsApp <b>${esc(prettyNumber(p.whatsapp || p.number))}</b> par screenshot bhejein</li>
            </ol>
          </div>
        </div>

        <!-- \u2705 Maine pay kar diya -->
        <div class="panel" data-paid-form>
          <h2 class="panel-title">${icon("check")} Maine pay kar diya \u2014 course kholein</h2>
          ${!isLoggedIn() ? `<p class="section-sub">Course aap ke account mein khulta hai \u2014 pehle login ya free account banayein, phir yahan Transaction ID likhein.</p>
               <div class="actions mt-6"><button type="button" class="btn btn-red" data-action="login-for-pay" data-next="/pay/${esc(c.slug)}">${icon("log-in")} Login / Sign Up</button></div>` : cloud ? `<p class="section-sub">Payment ke baad yeh form bharein \u2014 HNS TV team Easypaisa mein raqam check kar ke course khol degi (aksar chand ghanton mein).</p>
                 <div class="pay-status" data-pay-status hidden></div>
                 <form class="auth-form pay-form" novalidate>
                   <label class="auth-field"><span>Aap ka Easypaisa number (jis se paise bheje)</span><div class="auth-input"><input name="sender_number" inputmode="tel" placeholder="03XXXXXXXXX" required></div></label>
                   <label class="auth-field"><span>Transaction ID (TID)</span><div class="auth-input"><input name="tid" placeholder="Easypaisa receipt / SMS mein likha hota hai" required></div><p class="auth-hint">Misal: 12345678901 \u2014 SMS ya app ki receipt mein "TID" / "Transaction ID"</p></label>
                   <label class="auth-field"><span>Note (optional)</span><div class="auth-input"><input name="note" maxlength="300" placeholder="Koi baat batani ho"></div></label>
                   <div class="auth-error" role="alert" hidden></div>
                   <button type="submit" class="btn btn-red btn-lg">${icon("send")} Payment Ki Ittila Bhejein</button>
                 </form>` : `<p class="section-sub">Payment ke baad Easypaisa receipt ka screenshot WhatsApp <b>${esc(prettyNumber(p.whatsapp || p.number))}</b> par bhejein \u2014 HNS TV team tasdeeq kar ke aap ka course khol degi.</p>
                 <div class="actions mt-6"><a class="btn btn-wa btn-lg" href="${esc(whatsappLink(waText))}" target="_blank" rel="noopener">${icon("whatsapp")} WhatsApp par Screenshot Bhejein</a></div>`}
        </div>
      </div>

      <aside class="side-col">
        <div class="card episodes">
          <div class="episodes-head">${icon("lock", "orange")}<span>Course Content</span><small>${count} videos</small></div>
          <div class="locked-list">
            ${(c.titles && c.titles.length ? c.titles : Array.from({ length: count }, (_, i) => `Lesson ${i + 1}`)).map((t, i) => `<div class="locked-row"><span class="locked-index">${i + 1}</span><span dir="auto" class="locked-title clamp-2">${esc(t)}</span>${c.durations && c.durations[i] ? `<span class="locked-dur">${esc(c.durations[i])}</span>` : ""}${icon("lock")}</div>`).join("")}
          </div>
          <p class="locked-note">${icon("shield-check")} Payment ki tasdeeq ke baad yeh videos yahin chalengi \u2014 website aur app dono mein.</p>
        </div>
      </aside>
    </div>`;
    return {
      title: `Easypaisa Payment \u2014 ${c.name} \u2503 HNS TV`,
      html,
      mount(root) {
        const form = root.querySelector("form.pay-form");
        if (form) {
          const status = root.querySelector("[data-pay-status]");
          const err = form.querySelector(".auth-error");
          const btn = form.querySelector("button[type=submit]");
          const showStatus = (items, owned) => {
            if (owned.includes(c.slug)) {
              navigate(`/courses/${c.slug}`);
              return;
            }
            const mine = items.filter((x) => x.course === c.slug);
            if (!mine.length) return;
            const last = mine[0];
            status.hidden = false;
            status.innerHTML = last.status === "pending" ? `${icon("clock")} <b>Aap ki payment request mil gayi hai</b> (TID ${esc(last.tid)}) \u2014 tasdeeq ke baad course khul jayega. <button type="button" class="auth-link" data-action="check-payment">Status dobara check karein</button>` : last.status === "rejected" ? `${icon("circle-alert")} Pichli request manzoor nahi hui (TID ${esc(last.tid)}) \u2014 details check kar ke dobara bhejein ya WhatsApp par raabta karein.` : "";
            if (last.status === "pending") form.hidden = true;
          };
          const refresh = () => Promise.all([backend.payments.mine(), backend.courses.owned()]).then(([items, owned]) => {
            state.owned = owned;
            showStatus(items, owned);
          }).catch(() => {
          });
          refresh();
          status.addEventListener("click", (e) => {
            if (e.target.closest('[data-action="check-payment"]')) {
              refresh();
              toast("Status check ho raha hai\u2026");
            }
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
              if (tid.length < 6) throw new Error("Transaction ID (TID) sahi likhein \u2014 Easypaisa ke message/receipt mein hota hai");
              const payment = await backend.payments.submit({ course: c.slug, amount: c.price, sender_number: sender, tid, note: String(d.note || "").slice(0, 300) });
              toast("Shukriya! Aap ki payment request mil gayi \u2014 tasdeeq ke baad course khul jayega \u2705");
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
            toast(`\u{1F4F1} Easypaisa app mobile par kholein \u2014 Send Money \u2192 ${prettyNumber(pay().number)}`);
            openExternal(open.getAttribute("href"));
          });
        }
      }
    };
  }
  var courseVideosCache = /* @__PURE__ */ new Map();
  function coursePage(slug, query) {
    const c = findCourse(slug);
    if (!c) return notFound();
    if (!isOwned(c.slug)) return payPage(slug);
    if (!courseVideosCache.has(c.slug)) {
      return {
        title: `${c.name} \u2503 HNS TV`,
        html: `<div class="container" style="padding:60px 16px"><div class="loading"><div class="spinner"></div><p>Course load ho raha hai\u2026</p></div></div>`,
        mount() {
          backend.courses.videos(c.slug).then((videos) => {
            courseVideosCache.set(c.slug, videos || []);
            navigate(`/courses/${c.slug}${query.get("v") ? `?v=${query.get("v")}` : ""}`);
          }).catch((e) => toast(`\u274C ${e.message}`));
        }
      };
    }
    const vids = courseVideosCache.get(c.slug);
    if (!vids.length) {
      return {
        title: `${c.name} \u2503 HNS TV`,
        html: `<div class="container" style="padding:60px 16px">${emptyState("\u23F3", "Videos jald available hongi", "Aap ka course khula hai, magar is playlist ki videos abhi taiyar nahi. HNS TV team jald upload karegi \u2014 tab yeh yahin chalengi.", `<a class="btn btn-navy" href="${href("/courses")}">Paid Courses</a>`)}</div>`
      };
    }
    const cur = vids.find((v) => v.id === query.get("v")) || vids[0];
    const idx = vids.indexOf(cur);
    const prev = vids[idx - 1];
    const next = vids[idx + 1];
    const epLink = (id) => href(`/courses/${c.slug}?v=${id}`);
    const done = vids.filter((v) => watched.has(v.id)).length;
    const pct = Math.round(done / vids.length * 100);
    const title = titleOf(cur);
    const totalSec = vids.reduce((a, v) => a + durationToSec(v.duration), 0);
    const html = `
    <div class="breadcrumb"><div class="container"><a href="${href("/")}">Home</a><span>/</span><a href="${href("/courses")}">Paid Courses</a><span>/</span><b>${esc(c.name)}</b></div></div>
    <div class="container layout-series mt-6">
      <div class="main-col">
        <div class="player" data-player></div>
        <div class="panel">
          <div class="tags"><span class="tag tag-green">${icon("circle-check")} Kharida hua course</span><span class="tag tag-red">Lesson ${idx + 1} / ${vids.length}</span><span class="tag">${c.emoji || "\u{1F393}"} ${esc(c.name)}</span></div>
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
          <div class="stats-3"><div><b>${vids.length}</b><span>Lessons</span></div><div><b>${formatTotal(totalSec) || "\u2014"}</b><span>Total Time</span></div><div><b>${formatPrice(c)}</b><span>Fees (paid \u2713)</span></div></div>
          <p dir="auto" class="desc">${esc(c.description || `${c.name} \u2014 HNS TV ka paid course.`)}</p>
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
      title: `${title} \u2014 ${c.name} \u2503 HNS TV`,
      html,
      mount(root) {
        const stop = mountPlayer(root.querySelector("[data-player]"), cur.id, {
          title,
          onPlay: () => watched.add(cur.id),
          onEnded: () => {
            watched.add(cur.id);
            if (autoplay.get() && next) navigate(`/courses/${c.slug}?v=${next.id}`);
          }
        });
        mountAsk(root);
        return stop;
      }
    };
  }
  function notFound() {
    return {
      title: "Course nahi mila \u2503 HNS TV",
      html: `<div class="container" style="padding:80px 16px">${emptyState("\u{1F4C1}", "Yeh course nahi mila", "Link ghalat ho sakta hai.", `<a class="btn btn-navy" href="${href("/courses")}">Paid Courses</a>`)}</div>`
    };
  }
  function loginForPay(next) {
    requireLogin(next);
  }

  // js/pages.js
  var PAGE_SIZE = 24;
  var SERIES_SORTS = [
    { value: "recommended", label: "Recommended", icon: "star" },
    { value: "popular", label: "Popular", icon: "flame" },
    { value: "recent", label: "Recently Added", icon: "clock" }
  ];
  var longVideos = () => state.videos.filter((v) => v.kind !== "short");
  var shortVideos = () => state.videos.filter((v) => v.kind === "short");
  function heroCarousel() {
    const c = state.channel;
    const latest = sortByDate(state.videos.filter((v) => v.kind === "video"))[0];
    const stats = [[`${state.videos.length}+`, "Videos"], [`${state.series.length}`, "Series"], [`${c.subscribers || "\u2014"}+`, "Subscribers"], [`${c.views || "\u2014"}+`, "Views"]];
    const latestSlide = latest ? `<div class="hero-slide slide-3" data-slide="2">
        ${img([thumb(latest.id, "max"), thumb(latest.id, "hq")], "", "slide3-bg")}
        <div class="slide3-shade"></div>
        <div class="container">
          <div class="anim-up">
            <span class="latest-tag">${icon("radio")} Latest Upload</span>
            <h2 dir="auto" class="latest-title">${esc(titleOf(latest))}</h2>
            <p class="latest-meta">${formatViews(latest.views)} \u2022 ${timeAgo(latest.date)}${latest.duration ? ` \u2022 ${esc(latest.duration)}` : ""}</p>
            <div class="hero-actions">
              <a class="btn btn-gradient btn-lg" href="${href(`/watch/${latest.id}`)}">${icon("play", "fill")} Abhi Dekhein</a>
              <button type="button" class="btn btn-ghost btn-lg" data-action="scroll-series">Series Explore Karein</button>
            </div>
          </div>
          <a class="latest-thumb anim-up" href="${href(`/watch/${latest.id}`)}">
            ${img([thumb(latest.id, "max"), thumb(latest.id, "hq")], titleOf(latest))}
            <span class="big-play"><span>${icon("play", "fill")}</span></span>
          </a>
        </div>
      </div>` : "";
    return `<section class="hero" data-hero>
    <div class="hero-slides">
      <div class="hero-slide slide-1 active" data-slide="0">
        <img class="hero-bg" src="${esc(state.images.hero)}" alt="">
        <div class="hero-shade"></div>
        <div class="container">
          <div class="hero-text anim-up">
            <p class="hero-bismillah" dir="rtl">\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u0651\u0670\u06C1\u0650 \u0627\u0644\u0631\u064E\u0651\u062D\u0652\u0645\u0670\u0646\u0650 \u0627\u0644\u0631\u064E\u0651\u062D\u0650\u06CC\u0652\u0645</p>
            <h1 class="hero-title">Ilm-e-Deen Seekho,<br> Wo bhi Bilkul <span class="text-gradient">FREE</span></h1>
            <p class="hero-motto" dir="rtl">${SITE.motto}</p>
            <div class="hero-actions">
              <a class="btn btn-gradient btn-lg" href="${href("/videos")}">${icon("play", "fill")} Videos Dekhein</a>
              ${subscribeBtn("Subscribe Karein", "btn-white btn-lg")}
            </div>
            <dl class="hero-stats">${stats.map(([n, l]) => `<div><dt>${esc(n)}</dt><dd>${l}</dd></div>`).join("")}</dl>
          </div>
        </div>
      </div>
      <div class="hero-slide slide-2" data-slide="1">
        <div class="glow-orb"></div>
        <div class="container">
          <div class="anim-up">
            <p class="slide-kicker">Kyun HNS TV?</p>
            <h2 class="slide-title">Asli Ilm, <span class="text-gradient">Asaan Andaaz</span> Mein</h2>
            <ul class="features">${SITE.features.map((f) => `<li>${icon("circle-check")}${esc(f)}</li>`).join("")}</ul>
          </div>
          <div class="slide-logo"><div class="logo-glow">${img([state.images.logo], "HNS TV")}</div></div>
        </div>
      </div>
      ${latestSlide}
    </div>
    <button type="button" class="hero-arrow prev" data-hero-prev aria-label="Pichli slide">${icon("chevron-left")}</button>
    <button type="button" class="hero-arrow next" data-hero-next aria-label="Agli slide">${icon("chevron-right")}</button>
    <div class="hero-dots">${[0, 1, latest ? 2 : null].filter((x) => x !== null).map((k) => `<button type="button" class="${k === 0 ? "active" : ""}" data-hero-dot="${k}" aria-label="Slide ${k + 1}"></button>`).join("")}</div>
  </section>`;
  }
  function mountHero(root) {
    const hero = root.querySelector("[data-hero]");
    if (!hero) return void 0;
    const slides = [...hero.querySelectorAll("[data-slide]")];
    const dots = [...hero.querySelectorAll("[data-hero-dot]")];
    let i = 0;
    let paused = false;
    const show = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("active", k === i));
      dots.forEach((d, k) => d.classList.toggle("active", k === i));
    };
    hero.querySelector("[data-hero-prev]").addEventListener("click", () => show(i - 1));
    hero.querySelector("[data-hero-next]").addEventListener("click", () => show(i + 1));
    dots.forEach((d, k) => d.addEventListener("click", () => show(k)));
    hero.addEventListener("mouseenter", () => paused = true);
    hero.addEventListener("mouseleave", () => paused = false);
    const timer = setInterval(() => {
      if (!paused && !document.hidden) show(i + 1);
    }, 8e3);
    return () => clearInterval(timer);
  }
  function homePage() {
    const latest = sortByDate(state.videos.filter((v) => v.kind === "video")).slice(0, 8);
    const popular = sortByViews(longVideos()).slice(0, 8);
    const shorts = shortVideos();
    const lives = sortByDate(state.videos.filter((v) => v.kind === "live"));
    const counts = countTopics();
    const html = `
    ${heroCarousel()}

    <div class="container mt-8">${channelHeader("/")}</div>

    <section class="section" id="series"><div class="container">
      ${sectionHeader({ title: "Explore from", highlight: `${state.series.length}+ Series`, subtitle: "Mukammal silsilay \u2014 shuru se aakhir tak tarteeb se, bilkul free", action: pills("series-sort", SERIES_SORTS, "recommended") })}
      <div class="grid grid-series" data-series-grid>${sortSeries("recommended").slice(0, 8).map(seriesCard).join("")}</div>
      <div class="center mt-8">${viewAll("/series", `Sab ${state.series.length} Series Dekhein`)}</div>
    </div></section>

    ${paidFolderSection()}

    <section class="section"><div class="container">
      ${sectionHeader({ title: `${icon("sparkles", "orange")} Latest`, highlight: "Videos", subtitle: "HNS TV ki sab se nayi uploads", action: viewAll("/videos", `All ${longVideos().length} Videos`) })}
      <div class="grid grid-videos">${latest.map(videoCard).join("")}</div>
    </div></section>

    <section class="section"><div class="container">
      ${sectionHeader({ title: `${icon("clapperboard", "red")} HNS`, highlight: "Shorts", subtitle: "Chhoti magar qeemti baatein \u2014 ek minute mein", action: viewAll("/shorts", `All ${shorts.length} Shorts`) })}
      ${shortsGrid(shorts.slice(0, 14), shorts.map((v) => v.id), "shorts-row no-scrollbar")}
    </div></section>

    <section class="section"><div class="container">
      ${sectionHeader({ title: "Mauzuaat", highlight: "(Topics)", subtitle: "Apni pasand ka mauzu chunein" })}
      <div class="grid grid-topics">${state.topics.filter((t) => counts[t.slug]).map((t) => `<a class="topic-card" href="${href(`/videos?topic=${t.slug}`)}"><span class="topic-emoji">${t.emoji}</span><span class="topic-urdu">${esc(t.urdu)}</span><span class="topic-name">${esc(t.name)}</span><span class="topic-count">${counts[t.slug]} videos</span></a>`).join("")}</div>
    </div></section>

    <section class="section"><div class="container">
      ${sectionHeader({ title: `${icon("flame", "red")} Most`, highlight: "Popular", subtitle: "Sab se zyada dekhi jaane wali videos", action: viewAll("/videos?sort=popular") })}
      <div class="grid grid-videos">${popular.map(videoCard).join("")}</div>
    </div></section>

    ${lives.length ? `<section class="section"><div class="container">
      ${sectionHeader({ title: `${icon("radio", "red")} Live`, highlight: "Streams", subtitle: "Live Islamic Q&A aur lectures ki recordings", action: viewAll("/live", "Live Page") })}
      <div class="grid grid-live">${lives.map(videoCard).join("")}</div>
    </div></section>` : ""}

    ${state.posts.length ? `<section class="section"><div class="container">
      ${sectionHeader({ title: `${icon("newspaper", "red")} Channel`, highlight: "Posts", subtitle: "YouTube community posts \u2014 taaza khabrein aur nikaat", action: viewAll("/posts", `All ${state.posts.length} Posts`) })}
      <div class="grid grid-posts">${state.posts.slice(0, 3).map(postCard).join("")}</div>
    </div></section>` : ""}

    ${appPromo()}

    ${subscribeCTA()}`;
    return {
      title: "HNS TV \u2503 Islamic Knowledge & Spirituality \u2014 Free Bayanat, Series & Shorts",
      html,
      mount(root) {
        bindPills(root, "series-sort", (v) => {
          root.querySelector("[data-series-grid]").innerHTML = sortSeries(v).slice(0, 8).map(seriesCard).join("");
        });
        return mountHero(root);
      }
    };
  }
  function videosPage(query) {
    const st = {
      kind: ["all", "video", "live", "short"].includes(query.get("type")) ? query.get("type") : "all",
      sort: ["recent", "popular", "oldest"].includes(query.get("sort")) ? query.get("sort") : "recent",
      topic: query.get("topic") || "",
      text: "",
      limit: PAGE_SIZE
    };
    const topic = findTopic(st.topic);
    const counts = {
      all: longVideos().length,
      video: state.videos.filter((v) => v.kind === "video").length,
      live: state.videos.filter((v) => v.kind === "live").length,
      short: shortVideos().length
    };
    const filtered = () => {
      let list = state.videos.filter((v) => st.kind === "all" ? v.kind !== "short" : v.kind === st.kind);
      if (st.topic) list = list.filter((v) => (v.topics || []).includes(st.topic));
      if (st.text.trim()) {
        const m = matchText(st.text);
        list = list.filter((v) => m(`${v.title} ${v.clean}`));
      }
      if (st.sort === "popular") return sortByViews(list);
      if (st.sort === "oldest") return sortByDate(list).reverse();
      return st.kind === "short" ? list : sortByDate(list);
    };
    const chip = (slug, label) => `<a class="chip${st.topic === slug ? " active" : ""}" href="${href(slug ? `/videos?topic=${slug}` : "/videos")}">${label}</a>`;
    const html = `
    ${pageHero(
      "HNS TV Library",
      topic ? `${topic.emoji} ${esc(topic.name)} <span class="naskh orange">${esc(topic.urdu)}</span>` : `All <span class="text-gradient">Videos</span>`,
      `<span data-count>0</span> videos mil gayi \u2014 bayanat, lectures, live Q&A aur series. Sab bilkul free.`,
      `<div class="hero-search">${icon("search")}<input data-filter placeholder="In videos mein dhoondein\u2026" aria-label="Filter videos"><button type="button" data-clear hidden aria-label="Clear">${icon("x")}</button></div>`
    )}
    <div class="container mt-8">
      <div class="toolbar">
        ${pills("kind", [
      { value: "all", label: "All", icon: "film", count: counts.all },
      { value: "video", label: "Videos", count: counts.video },
      { value: "live", label: "Live", icon: "radio", count: counts.live },
      { value: "short", label: "Shorts", count: counts.short }
    ], st.kind)}
        ${pills("sort", [
      { value: "recent", label: "Recently Added", icon: "clock" },
      { value: "popular", label: "Popular", icon: "flame" },
      { value: "oldest", label: "Oldest", icon: "history" }
    ], st.sort)}
      </div>
      <div class="chips">${chip("", "Sab Mauzuaat")}${state.topics.map((t) => chip(t.slug, `${t.emoji} ${esc(t.name)}`)).join("")}</div>
      <div class="mt-8" data-results></div>
    </div>`;
    return {
      title: topic ? `${topic.name} Videos \u2503 HNS TV` : "All Videos \u2503 HNS TV",
      html,
      mount(root) {
        const results = root.querySelector("[data-results]");
        const input = root.querySelector("[data-filter]");
        const clear = root.querySelector("[data-clear]");
        const draw = () => {
          const list = filtered();
          root.querySelector("[data-count]").textContent = list.length;
          if (!list.length) {
            results.innerHTML = emptyState("\u{1F50D}", "Koi video nahi mili", "Filter badal kar ya doosra lafz likh kar dobara try karein.");
            return;
          }
          const shown = list.slice(0, st.limit);
          results.innerHTML = (st.kind === "short" ? shortsGrid(shown, list.map((v) => v.id)) : `<div class="grid grid-videos">${shown.map(videoCard).join("")}</div>`) + (st.limit < list.length ? `<div class="center mt-10"><button type="button" class="btn btn-navy btn-lg" data-more>Load More (${list.length - st.limit} baaqi)</button></div>` : "");
        };
        bindPills(root, "kind", (v) => {
          st.kind = v;
          st.limit = PAGE_SIZE;
          draw();
        });
        bindPills(root, "sort", (v) => {
          st.sort = v;
          st.limit = PAGE_SIZE;
          draw();
        });
        input.addEventListener("input", debounce(() => {
          st.text = input.value;
          st.limit = PAGE_SIZE;
          clear.hidden = !input.value;
          draw();
        }, 150));
        clear.addEventListener("click", () => {
          input.value = "";
          st.text = "";
          clear.hidden = true;
          draw();
          input.focus();
        });
        results.addEventListener("click", (e) => {
          if (e.target.closest("[data-more]")) {
            st.limit += PAGE_SIZE;
            draw();
          }
        });
        draw();
      }
    };
  }
  function shortsPage(query) {
    const all = shortVideos();
    const html = `
    ${pageHero(
      "HNS TV Shorts",
      `Chhoti Videos, <span class="text-gradient">Bari Baatein</span>`,
      `${all.length} shorts \u2014 Naat, Ramadan reminders, Kashf, Hizbul Bahr aur bohat kuch. Swipe karein aur dekhte jayein.`,
      `<div class="hero-actions"><button type="button" class="btn btn-gradient btn-lg" data-play-all>${icon("play", "fill")} Shorts Play Karein</button><a class="btn btn-ghost btn-lg" href="${links.shorts}" target="_blank" rel="noopener">YouTube par Shorts</a></div>`
    )}
    <div class="container mt-8">
      ${pills("shorts-sort", [{ value: "latest", label: "Latest", icon: "clock" }, { value: "popular", label: "Popular", icon: "flame" }], "latest")}
      <div class="mt-6" data-shorts-list>${shortsGrid(all)}</div>
    </div>`;
    return {
      title: "Shorts \u2503 HNS TV",
      html,
      mount(root) {
        let list = all;
        bindPills(root, "shorts-sort", (v) => {
          list = v === "popular" ? sortByViews(all) : all;
          root.querySelector("[data-shorts-list]").innerHTML = shortsGrid(list);
        });
        root.querySelector("[data-play-all]").addEventListener("click", () => openShorts(list.map((v) => v.id), 0));
        const start = query.get("v");
        if (start) {
          const ids = all.map((v) => v.id);
          const k = ids.indexOf(start);
          openShorts(k >= 0 ? ids : [start], Math.max(k, 0));
        }
      }
    };
  }
  function seriesListPage() {
    const total = state.series.filter((s) => s.slug !== "all-videos").reduce((a, s) => a + s.video_ids.length, 0);
    const html = `
    ${pageHero("Mukammal Silsilay", `Explore from <span class="text-gradient">${state.series.length}+ Series</span>`, `${total}+ episodes \u2014 har series ko shuru se aakhir tak tarteeb se dekhein. Aap ki progress khud save hoti hai.`)}
    <div class="container mt-8">
      ${pills("series-sort", SERIES_SORTS, "recommended")}
      <div class="grid grid-series mt-6" data-series-grid>${state.series.map(seriesCard).join("")}</div>
    </div>`;
    return {
      title: "Explore Series \u2503 HNS TV",
      html,
      mount(root) {
        bindPills(root, "series-sort", (v) => {
          root.querySelector("[data-series-grid]").innerHTML = sortSeries(v).map(seriesCard).join("");
        });
      }
    };
  }
  function seriesPage(slug, query) {
    const s = findSeries(slug);
    if (!s) return notFoundPage();
    const { vids, totalSec, views } = seriesStats(s);
    if (!vids.length) return notFoundPage();
    const cur = vids.find((v) => v.id === query.get("v")) || vids[0];
    const idx = vids.indexOf(cur);
    const prev = vids[idx - 1];
    const next = vids[idx + 1];
    const epLink = (id) => href(`/series/${s.slug}?v=${id}`);
    const done = vids.filter((v) => watched.has(v.id)).length;
    const pct = Math.round(done / vids.length * 100);
    const title = titleOf(cur);
    const desc = s.description || seriesBlurb(s);
    const html = `
    <div class="breadcrumb"><div class="container"><a href="${href("/")}">Home</a><span>/</span><a href="${href("/series")}">Series</a><span>/</span><b>${esc(s.name)}</b></div></div>
    <div class="container layout-series mt-6">
      <div class="main-col">
        <div class="player" data-player></div>
        <div class="panel">
          <div class="tags"><span class="tag tag-red">Episode ${idx + 1} / ${vids.length}</span><span class="tag">${s.emoji} ${esc(s.name)}</span></div>
          <h1 dir="auto" class="watch-title${hasUrdu(title) ? " is-urdu" : ""}">${esc(title)}</h1>
          <p class="meta-line"><span>${icon("eye")} ${formatViews(cur.views)}</span>${cur.date ? `<span>${timeAgo(cur.date)}</span>` : ""}${cur.duration ? `<span>${icon("clock")} ${esc(cur.duration)}</span>` : ""}</p>
          <div class="ep-nav">
            <div class="ep-buttons">
              <a class="btn btn-outline" ${prev ? `href="${epLink(prev.id)}"` : 'aria-disabled="true"'}>${icon("chevron-left")} Pichla</a>
              <a class="btn btn-navy" ${next ? `href="${epLink(next.id)}"` : 'aria-disabled="true"'}>Agla Episode ${icon("chevron-right")}</a>
            </div>
            ${autoplaySwitch("Auto-play next")}
          </div>
        </div>
        <div class="panel">
          <h2 class="panel-title">About This Series</h2>
          <div class="stats-3">
            <div><b>${vids.length}</b><span>Episodes</span></div>
            <div><b>${formatTotal(totalSec) || "\u2014"}</b><span>Total Time</span></div>
            <div><b>${formatViews(views).replace(" views", "")}</b><span>Views</span></div>
          </div>
          <p dir="auto" class="desc clamp-5" data-desc>${esc(desc)}</p>
          ${desc.length > 260 ? `<button type="button" class="more-btn" data-more-desc>Mazeed parhein</button>` : ""}
          <div class="panel-foot">
            <a class="btn btn-red" href="https://www.youtube.com/playlist?list=${encodeURIComponent(s.id)}" target="_blank" rel="noopener">${icon("youtube")} Playlist on YouTube ${icon("external-link")}</a>
            ${shareButtons(shareUrl(`/series/${s.slug}`, `https://www.youtube.com/playlist?list=${encodeURIComponent(s.id)}`), `${s.name} \u2014 HNS TV`)}
          </div>
        </div>
        ${askBox(cur)}
      </div>
      <aside class="side-col">
        <div class="card episodes">
          <button type="button" class="episodes-head" data-toggle-episodes>${icon("list-video", "orange")}<span>Series Content</span>${icon("chevron-down", "chev")}</button>
          <div class="episodes-progress">
            <div class="progress-row"><span>${done}/${vids.length} dekh li</span><b>${pct}%</b></div>
            <div class="progress"><div class="progress-bar" style="width:${pct}%"></div></div>
          </div>
          <div class="episodes-list thin-scrollbar" data-episodes>${vids.map((v, k) => videoRow(v, epLink(v.id), { index: k + 1, active: v.id === cur.id, seen: watched.has(v.id) })).join("")}</div>
        </div>
      </aside>
    </div>`;
    return {
      title: `${s.name} \u2503 HNS TV Series`,
      html,
      mount(root) {
        const stop = mountPlayer(root.querySelector("[data-player]"), cur.id, {
          title,
          kind: cur.kind,
          embed: cur.embed !== false,
          onPlay: () => watched.add(cur.id),
          onEnded: () => {
            watched.add(cur.id);
            if (autoplay.get() && next) navigate(`/series/${s.slug}?v=${next.id}`);
          }
        });
        const more = root.querySelector("[data-more-desc]");
        if (more) {
          more.addEventListener("click", () => {
            const open = !root.querySelector("[data-desc]").classList.toggle("clamp-5");
            more.textContent = open ? "Kam dikhayein" : "Mazeed parhein";
          });
        }
        const list = root.querySelector("[data-episodes]");
        root.querySelector("[data-toggle-episodes]").addEventListener("click", (e) => {
          list.hidden = !list.hidden;
          e.currentTarget.classList.toggle("closed", list.hidden);
        });
        const active = list.querySelector(".row.active");
        if (active) list.scrollTop = Math.max(active.offsetTop - list.offsetTop - 8, 0);
        mountAsk(root);
        return stop;
      }
    };
  }
  function watchPage(id) {
    const v = state.map.get(id) || { id, title: "HNS TV Video", clean: "HNS TV Video", kind: "video", views: 0, topics: [] };
    const title = titleOf(v);
    const inSeries = seriesOfVideo(id);
    const myTopics = v.topics || [];
    watched.add(id);
    const s0 = inSeries[0];
    const nextInSeries = s0 ? s0.video_ids[s0.video_ids.indexOf(id) + 1] : void 0;
    const seriesIds = new Set(inSeries.flatMap((s) => s.video_ids));
    const byDate = sortByDate(longVideos());
    const rank = new Map(byDate.map((x, i) => [x.id, i]));
    const related = byDate.filter((x) => x.id !== id).map((x) => ({
      x,
      score: (x.id === nextInSeries ? 100 : 0) + (seriesIds.has(x.id) ? 10 : 0) + (x.topics || []).filter((t) => myTopics.includes(t)).length * 4
    })).sort((a, b) => b.score - a.score || rank.get(a.x.id) - rank.get(b.x.id)).slice(0, 18).map((r) => r.x);
    const next = related[0];
    const html = `
    <div class="container layout-watch mt-6">
      <div class="main-col">
        <div class="player" data-player></div>
        <div class="panel">
          <div class="tags">
            ${v.kind === "live" ? `<span class="tag tag-live">\u{1F534} Live Replay</span>` : ""}
            ${v.kind === "short" ? `<span class="tag tag-red">Short</span>` : ""}
            ${myTopics.map((t) => findTopic(t)).filter(Boolean).map((t) => `<a class="tag" href="${href(`/videos?topic=${t.slug}`)}">${t.emoji} ${esc(t.name)}</a>`).join("")}
          </div>
          <h1 dir="auto" class="watch-title${hasUrdu(title) ? " is-urdu" : ""}">${esc(title)}</h1>
          <p class="meta-line"><span>${icon("eye")} ${formatViews(v.views)}</span>${v.date ? `<span>${icon("calendar")} ${timeAgo(v.date)}</span>` : ""}${v.duration ? `<span>${icon("clock")} ${esc(v.duration)}</span>` : ""}</p>
          <div class="split">
            <div class="channel-row">
              ${img([state.images.logo], "HNS TV", "channel-avatar")}
              <div><b>HNS TV</b><small>${esc(state.channel.subscribers || "")} subscribers</small></div>
              ${subscribeBtn("Subscribe")}
            </div>
            <div class="actions">
              ${saveButton(id)}
              <a class="btn btn-soft" href="${ytUrl(v)}" target="_blank" rel="noopener">YouTube par ${icon("external-link")}</a>
            </div>
          </div>
          <div class="split" style="display:block">
            <p class="share-label">Share karein \u2014 sadqa-e-jariya \u{1F932}</p>
            ${shareButtons(shareUrl(`/watch/${id}`, ytUrl(v)), title)}
          </div>
          ${inSeries.length ? `<div class="series-box">
            <p>${icon("layers")} Yeh video in series ka hissa hai:</p>
            <div class="series-box-links">${inSeries.map((s) => `<a href="${href(`/series/${s.slug}?v=${id}`)}">${s.emoji} ${esc(s.name)} (${s.video_ids.indexOf(id) + 1}/${s.video_ids.length})</a>`).join("")}</div>
          </div>` : ""}
        </div>
        ${askBox(v)}
      </div>
      <aside class="side-col">
        <div class="card upnext">
          <div class="upnext-head"><h2>Up Next</h2>${autoplaySwitch("Autoplay")}</div>
          <div class="upnext-list">${related.map((x) => videoRow(x, href(`/watch/${x.id}`), { seen: watched.has(x.id) })).join("")}</div>
        </div>
      </aside>
    </div>`;
    return {
      title: `${title} \u2014 HNS TV`,
      html,
      mount(root) {
        const stop = mountPlayer(root.querySelector("[data-player]"), id, {
          title,
          kind: v.kind,
          embed: v.embed !== false,
          onEnded: () => {
            if (autoplay.get() && next) navigate(`/watch/${next.id}`);
          }
        });
        mountAsk(root);
        return stop;
      }
    };
  }
  function livePage() {
    const lives = sortByDate(state.videos.filter((v) => v.kind === "live"));
    const html = `
    ${pageHero("HNS TV Live", `<span class="ping-dot"></span> Live Islamic <span class="text-gradient">Q&amp;A</span>`, "\u0622\u067E \u06A9\u06D2 \u0633\u0648\u0627\u0644\u0648\u06BA \u06A9\u06D2 \u062C\u0648\u0627\u0628\u0627\u062A \u0644\u0627\u0626\u06CC\u0648 \u2014 Live bayanat aur sawal-jawab. Notification ON karein taake koi live miss na ho.")}
    <div class="container mt-8 live-grid">
      <div class="live-player" data-live>
        ${img([state.images.banner], "")}
        <div class="live-placeholder">
          <button type="button" class="live-play" data-action="load-live" aria-label="Live player load karein">${icon("play", "fill")}</button>
          <b>Live Player Load Karein</b>
          <p>Agar HNS TV abhi live hai to stream yahin chalegi. Live na ho to neeche pichli live streams dekhein.</p>
        </div>
      </div>
      <div class="card live-card">
        <h2>${icon("radio")} Live Kab Hota Hai?</h2>
        <p>HNS TV par waqtan fawaqtan Live Islamic Q&amp;A, Tasawwuf lectures aur roohani nashist hoti hai. Subscribe kar ke \u{1F514} bell icon dabayein \u2014 live shuru hote hi notification mil jayegi.</p>
        <div class="btns">
          <a class="btn btn-navy btn-lg" href="${links.live}" target="_blank" rel="noopener">${icon("youtube", "red")} YouTube Live par Jayein</a>
          ${subscribeBtn("Subscribe & Bell \u{1F514}", "btn-lg")}
        </div>
      </div>
    </div>
    <section class="section"><div class="container">
      ${sectionHeader({ title: "Pichli", highlight: "Live Streams", subtitle: `${lives.length} live recordings` })}
      ${lives.length ? `<div class="grid grid-live">${lives.map(videoCard).join("")}</div>` : emptyState("\u{1F4E1}", "Abhi koi live recording nahi")}
    </div></section>`;
    return { title: "Live Islamic Q&A \u2503 HNS TV", html };
  }
  function aboutPage() {
    const c = state.channel;
    const stats = [
      ["users", `${c.subscribers || "\u2014"}+`, "Subscribers"],
      ["video", `${state.videos.length}+`, "Videos"],
      ["eye", `${c.views || "\u2014"}+`, "Total Views"],
      ["calendar", c.joined || "\u2014", "Joined"],
      ["map-pin", c.country || "Pakistan", "Country"]
    ];
    const initials = (n) => n.split(" ").filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");
    const html = `
    <div class="container mt-6">
      <div class="about-card">
        ${img([state.images.banner], "HNS TV", "about-banner")}
        <div class="about-head">
          <div class="about-id">
            ${img([state.images.logo], "HNS TV", "about-avatar")}
            <div><h1 class="about-name">HNS TV</h1><p class="about-sub">${esc(c.handle || "@HNStvIslamic")} \u2022 ${esc(c.subscribers || "")} subscribers \u2022 ${state.videos.length} videos</p></div>
          </div>
          <div class="actions">${subscribeBtn()}<a class="btn btn-soft" href="${links.channel}" target="_blank" rel="noopener">${icon("globe")} Channel</a></div>
        </div>
      </div>
    </div>
    <div class="container mt-8 about-grid">
      <div class="main-col">
        <div class="urdu-block" dir="rtl">
          <p class="urdu big">\u0628\u0633\u0645 \u0627\u0644\u0644\u06C1 \u0627\u0644\u0631\u062D\u0645\u0646 \u0627\u0644\u0631\u062D\u06CC\u0645</p>
          <p class="urdu mid">\u{1F539} ${SITE.tagline} \u{1F539}</p>
          <p class="urdu body">${SITE.about}</p>
        </div>
        <div class="panel">
          <h2 class="panel-title">Hamara Maqsad \u2014 Yahan Aap Paayenge</h2>
          <div class="mission-grid">${SITE.mission.map((m) => `<div class="mission"><span class="emoji">${m.icon}</span><div><p class="urdu" dir="rtl">${m.urdu}</p><p>${m.roman}</p></div></div>`).join("")}</div>
        </div>
        <div class="panel">
          <h2 class="panel-title">${icon("mic", "red")} Ulama &amp; Speakers</h2>
          <p class="section-sub">Silsila Naqshbandiya Shazliya ke ulama-e-kiraam ke bayanat</p>
          <div class="scholars">${SITE.scholars.map((s) => `<a class="scholar" href="${href(`/search?q=${encodeURIComponent(s.search)}`)}"><span class="scholar-avatar">${initials(s.name)}</span><span><b>${esc(s.name)}</b><small>${esc(s.role)}</small></span></a>`).join("")}</div>
        </div>
      </div>
      <aside class="side-stack">
        <div class="panel">
          <h2 class="panel-title">Channel Stats</h2>
          <ul class="stats-list">${stats.map(([ic, val, label]) => `<li><span class="ico-box">${icon(ic)}</span><span><b>${esc(val)}</b><small>${label}</small></span></li>`).join("")}</ul>
        </div>
        <div class="panel dev-card">
          <span class="dev-badge">${icon("sparkles")} The Developer</span>
          <div class="dev-body">
            <span class="dev-avatar" aria-hidden="true">AK</span>
            <div><b class="dev-name">Ahmed Ali Khan</b><small>Developer of the HNS TV website</small></div>
          </div>
        </div>
        <div class="panel">
          <h2 class="panel-title">Raabta &amp; Share</h2>
          <p class="section-sub">Sawalat ke liye har video ke neeche "Apna Sawal Poochein" use karein. Channel share kar ke ilm phelayein.</p>
          <div class="mt-6"><a class="btn btn-navy btn-lg" style="width:100%" href="${links.community}" target="_blank" rel="noopener">${icon("bell")} Community Posts</a></div>
          <div class="mt-6">${shareButtons(shareUrl("/"), "HNS TV \u2014 Islamic Knowledge & Spirituality")}</div>
        </div>
      </aside>
    </div>
    ${subscribeCTA()}
    ${appInstallSection()}`;
    return {
      title: "About HNS TV \u2503 \u0627\u0633\u0644\u0627\u0645 \u0627\u0648\u0631 \u0639\u0644\u0645 \u06A9\u06CC \u0631\u0648\u0634\u0646\u06CC \u0645\u06CC\u06BA \u0622\u067E \u06A9\u0627 \u0686\u06CC\u0646\u0644",
      html,
      mount() {
        if (location.hash.includes("#install") || new URLSearchParams(location.search).has("install")) {
          setTimeout(() => document.getElementById("install")?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
        }
      }
    };
  }
  function searchPage(q) {
    const res = searchAll(q);
    const long = res.videos.filter((v) => v.kind !== "short");
    const shorts = res.videos.filter((v) => v.kind === "short");
    const total = res.series.length + res.videos.length;
    const html = `
    ${pageHero("Search Results", `\u201C<span class="text-gradient">${esc(q)}</span>\u201D`, `${total} results mile`)}
    <div class="container">
      ${total === 0 ? `<div class="mt-8">${emptyState("\u{1F50D}", "Koi result nahi mila", "Spelling check karein ya mukhtasar lafz likhein \u2014 jaise \u201CHizb\u201D, \u201CKashf\u201D, \u201CRamadan\u201D, \u201CIstikhara\u201D.", `<a class="btn btn-navy" href="${href("/videos")}">All Videos Dekhein</a>`)}</div>` : ""}
      ${res.series.length ? `<section class="section">${sectionHeader({ title: "Series", highlight: `(${res.series.length})` })}<div class="grid grid-series">${res.series.map(seriesCard).join("")}</div></section>` : ""}
      ${long.length ? `<section class="section">${sectionHeader({ title: "Videos", highlight: `(${long.length})` })}<div class="grid grid-videos">${long.map(videoCard).join("")}</div></section>` : ""}
      ${shorts.length ? `<section class="section">${sectionHeader({ title: "Shorts", highlight: `(${shorts.length})` })}${shortsGrid(shorts)}</section>` : ""}
    </div>`;
    return { title: q ? `\u201C${q}\u201D \u2014 Search \u2503 HNS TV` : "Search \u2503 HNS TV", html };
  }
  function myListPage() {
    const savedList = saved.list().map((id) => state.map.get(id)).filter(Boolean);
    const historyList = watched.list().map((id) => state.map.get(id)).filter(Boolean).slice(0, 24);
    const mixed = (list) => {
      const longs = list.filter((v) => v.kind !== "short");
      const shorts = list.filter((v) => v.kind === "short");
      return `${longs.length ? `<div class="grid grid-videos">${longs.map(videoCard).join("")}</div>` : ""}${shorts.length ? `<div class="mt-6">${shortsGrid(shorts)}</div>` : ""}`;
    };
    const clearBtn = (action) => `<button type="button" class="btn btn-outline" data-action="${action}">${icon("trash-2")} Clear</button>`;
    const html = `
    ${pageHero("Meri List", `Saved &amp; <span class="text-gradient">History</span>`, "Aap ki saved videos aur haal hi mein dekhi gayi videos \u2014 sirf aap ke device par mehfooz.")}
    <div class="container">
      <section class="section">
        ${sectionHeader({ title: `${icon("bookmark", "red")} Saved`, highlight: `(${savedList.length})`, action: savedList.length ? clearBtn("clear-saved") : "" })}
        ${savedList.length ? mixed(savedList) : emptyState("\u{1F516}", "Abhi koi video save nahi ki", "Kisi bhi video par \u201CSave\u201D dabayein \u2014 woh yahan aa jayegi.", `<a class="btn btn-navy" href="${href("/videos")}">Videos Dekhein</a>`)}
      </section>
      <section class="section">
        ${sectionHeader({ title: `${icon("history", "orange")} Recently`, highlight: "Watched", action: historyList.length ? clearBtn("clear-history") : "" })}
        ${historyList.length ? mixed(historyList) : emptyState("\u{1F4FA}", "History khaali hai", "Jo videos aap dekhenge woh yahan nazar aayengi.")}
      </section>
    </div>`;
    return { title: "Meri List \u2503 HNS TV", html };
  }
  function appPage() {
    const installed = pwa.installed();
    const phoneVideos = sortByDate(state.videos.filter((v) => v.kind === "video")).slice(0, 3);
    const features = [
      ["zap", "Tez", "Home screen se ek tap mein khulti hai"],
      ["smartphone", "Full Screen", "Browser ke baghair \u2014 bilkul app jaisi"],
      ["sparkles", "Nayi Videos", "Channel ki nayi videos khud aa jati hain"],
      ["wifi-off", "Kam Internet", "App ka dhancha mobile mein save rehta hai"],
      ["bookmark", "Meri List", "Saved videos aur history mehfooz"],
      ["monitor-smartphone", "Har Device", "Android, iPhone aur Computer"]
    ];
    const html = `
    ${pageHero("HNS TV Mobile App", `HNS TV ab aap ke <span class="text-gradient">Mobile</span> mein \u{1F4F1}`, "Ek tap mein install karein \u2014 home screen par HNS TV ka icon, full screen app, bilkul free. Play Store ki zaroorat nahi.")}
    <div class="container mt-8 app-grid">
      <div class="phone-wrap" aria-hidden="true">
        <div class="phone">
          <div class="phone-notch"></div>
          <div class="phone-screen">
            <div class="phone-header">${img([state.images.logo], "", "phone-logo")}<b>HNS TV</b></div>
            <div class="phone-cards">${phoneVideos.map((v) => `<div class="phone-card">${img([thumb(v.id, "mq")], "")}<p class="clamp-2" dir="auto">${esc(titleOf(v))}</p></div>`).join("")}</div>
            <div class="phone-tabs">${["house", "film", "clapperboard", "layers", "radio"].map((i) => icon(i)).join("")}</div>
          </div>
        </div>
      </div>
      <div class="app-options">
        ${installed ? `<div class="card app-card done"><h2>\u2705 App install ho chuki hai</h2><p>Aap HNS TV app istemal kar rahe hain \u2014 JazakAllah! Nayi videos khud aati rahengi.</p></div>` : ""}
        ${!installed && state.apk && state.shell === "web" ? `<div class="card app-card${device.android ? " highlight" : ""}">
          <h2>${icon("download", "red")} Android App (APK) \u2014 seedha install</h2>
          <p>Button dabayein \u2014 <b>HNS-TV.apk</b> download hogi, phir file par tap karein aur Install karein. WhatsApp par doston ko bhi bhej sakte hain.</p>
          <button type="button" class="btn btn-red btn-lg" data-action="download-apk">${icon("download")} App Install Karein (APK)</button>
          <ol class="steps"><li>Download hone ke baad notification / Downloads mein <b>HNS-TV.apk</b> par tap karein</li><li>Mobile poochay to <b>"Allow from this source"</b> (Unknown apps) ON karein</li><li><b>Install</b> \u2192 <b>Open</b> \u2705</li></ol>
        </div>` : ""}
        ${installed ? "" : `
        <div class="card app-card" data-install-card>
          <h2>${icon("smartphone", "red")} Bina APK \u2014 1-Tap Install (Chrome)</h2>
          <p>Android (Chrome) aur Computer par neeche wala button dabayein \u2014 HNS TV app ban kar home screen par aa jayegi.</p>
          <button type="button" class="btn btn-navy btn-lg" data-action="install-app" data-pwa-only>${icon("download")} Install HNS TV App</button>
          <p class="muted small" data-install-hint></p>
        </div>`}
        <div class="card app-card${device.android ? " highlight" : ""}" data-steps="android">
          <h2>\u{1F916} Android (Chrome)</h2>
          <ol class="steps"><li>Chrome mein upar kone par ${icon("ellipsis-vertical")} menu dabayein</li><li><b>"Install app"</b> ya <b>"Add to Home screen"</b> chunein</li><li><b>Install</b> dabayein \u2014 HNS TV ka icon home screen par aa jayega</li></ol>
        </div>
        <div class="card app-card${device.ios ? " highlight" : ""}" data-steps="ios">
          <h2>\u{1F34E} iPhone / iPad (Safari)</h2>
          <ol class="steps"><li>Website <b>Safari</b> mein kholein aur neeche ${icon("share")} <b>Share</b> dabayein</li><li>Neeche scroll kar ke ${icon("square-plus")} <b>"Add to Home Screen"</b> chunein</li><li>Upar <b>Add</b> dabayein \u2705</li></ol>
        </div>
        <div class="card app-card qr-card">
          <img class="qr" src="https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=10&data=${encodeURIComponent(siteUrl("/app"))}" alt="QR code" loading="lazy" referrerpolicy="no-referrer">
          <div><h2>${icon("qr-code", "red")} Computer par hain?</h2><p>Mobile ke camera se yeh QR code scan karein \u2014 website mobile par khul jayegi, phir wahan se install kar lein.</p></div>
        </div>
      </div>
    </div>
    <section class="section"><div class="container">
      ${sectionHeader({ title: "App ke", highlight: "Fayde", subtitle: "Ek dafa install karein, ilm ki roshni hamesha saath rakhein" })}
      <div class="grid grid-topics">${features.map(([i, t, d]) => `<div class="topic-card feature">${icon(i, "red")}<b>${t}</b><span>${d}</span></div>`).join("")}</div>
    </div></section>`;
    return {
      title: "HNS TV Mobile App \u2503 Install karein",
      html,
      mount(root) {
        const hint = root.querySelector("[data-install-hint]");
        const update = () => {
          if (!hint) return;
          hint.textContent = pwa.canPrompt() ? "\u2705 Aap ka browser tayyar hai \u2014 button dabate hi install ho jayegi." : device.ios ? "iPhone par neeche diya gaya 'iPhone / iPad (Safari)' wala tareeqa istemal karein." : "Button kaam na kare to neeche diye gaye tareeqe se install karein (Chrome menu \u22EE \u2192 Install app).";
        };
        update();
        return pwa.onChange(update);
      }
    };
  }
  function postsPage() {
    const posts = state.posts;
    const html = `
    ${pageHero("HNS TV Community", `Channel ki <span class="text-gradient">Posts</span>`, `${posts.length} posts \u2014 taaza khabrein, bayanat ke nikaat aur tasveerein, bilkul YouTube app ke "Posts" tab ki tarah.`)}
    <div class="container mt-8">
      <div class="posts-wrap">
        ${posts.length ? posts.map(postCard).join("") : emptyState("\u{1F4F0}", "Abhi koi post nahi", "Jab channel par nayi post aayegi, woh yahan nazar aayegi.")}
        <div class="center"><a class="btn btn-outline" href="${links.community}" target="_blank" rel="noopener">${icon("youtube", "red")} YouTube par sab posts dekhein</a></div>
      </div>
    </div>`;
    return { title: "Community Posts \u2503 HNS TV", html };
  }
  function notFoundPage() {
    return {
      title: "Page nahi mila \u2503 HNS TV",
      html: `<div class="container" style="padding:80px 16px">${emptyState("\u{1F9ED}", "Yeh page nahi mila", "Link ghalat ho sakta hai. Home par wapas jayein ya videos explore karein.", `<a class="btn btn-navy" href="${href("/")}">Home</a><a class="btn btn-outline" href="${href("/videos")}">All Videos</a>`)}</div>`
    };
  }

  // js/zip.js
  var TABLE = null;
  function crc32(bytes) {
    if (!TABLE) {
      TABLE = new Uint32Array(256);
      for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
        TABLE[n] = c >>> 0;
      }
    }
    let crc = 4294967295;
    for (let i = 0; i < bytes.length; i++) crc = TABLE[(crc ^ bytes[i]) & 255] ^ crc >>> 8;
    return (crc ^ 4294967295) >>> 0;
  }
  async function bytesFromUrl(url) {
    const comma = url.indexOf(",");
    if (url.startsWith("data:") && comma > 0) {
      const meta = url.slice(5, comma);
      const body = url.slice(comma + 1);
      if (meta.endsWith(";base64")) {
        const bin = atob(body);
        const out = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
        return out;
      }
      return new TextEncoder().encode(decodeURIComponent(body));
    }
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url} nahi mila (${res.status})`);
    return new Uint8Array(await res.arrayBuffer());
  }
  function makeZip(files) {
    const enc = new TextEncoder();
    const now = /* @__PURE__ */ new Date();
    const time = now.getHours() << 11 | now.getMinutes() << 5 | Math.floor(now.getSeconds() / 2);
    const date = Math.max(now.getFullYear() - 1980, 0) << 9 | now.getMonth() + 1 << 5 | now.getDate();
    const parts = [];
    const central = [];
    let offset = 0;
    for (const file of files) {
      const name = enc.encode(file.name);
      const data = typeof file.data === "string" ? enc.encode(file.data) : file.data;
      const crc = crc32(data);
      const head = new DataView(new ArrayBuffer(30));
      head.setUint32(0, 67324752, true);
      head.setUint16(4, 20, true);
      head.setUint16(6, 2048, true);
      head.setUint16(8, 0, true);
      head.setUint16(10, time, true);
      head.setUint16(12, date, true);
      head.setUint32(14, crc, true);
      head.setUint32(18, data.length, true);
      head.setUint32(22, data.length, true);
      head.setUint16(26, name.length, true);
      head.setUint16(28, 0, true);
      parts.push(new Uint8Array(head.buffer), name, data);
      const cd = new DataView(new ArrayBuffer(46));
      cd.setUint32(0, 33639248, true);
      cd.setUint16(4, 788, true);
      cd.setUint16(6, 20, true);
      cd.setUint16(8, 2048, true);
      cd.setUint16(10, 0, true);
      cd.setUint16(12, time, true);
      cd.setUint16(14, date, true);
      cd.setUint32(16, crc, true);
      cd.setUint32(20, data.length, true);
      cd.setUint32(24, data.length, true);
      cd.setUint16(28, name.length, true);
      cd.setUint32(38, (file.exec ? 33261 : 33188) << 16 >>> 0, true);
      cd.setUint32(42, offset, true);
      central.push(new Uint8Array(cd.buffer), name);
      offset += 30 + name.length + data.length;
    }
    const size = central.reduce((n, c) => n + c.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 101010256, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, size, true);
    end.setUint32(16, offset, true);
    return new Blob([...parts, ...central, new Uint8Array(end.buffer)], { type: "application/zip" });
  }

  // js/code.js
  var ROOT = "hnstv-web/";
  var ORDER = [
    "hnstv-web/index.html",
    "hnstv-web/js/config.js",
    "hnstv-web/css/style.css",
    "hnstv-web/js/app.js",
    "hnstv-web/js/core.js",
    "hnstv-web/js/backend.js",
    "hnstv-web/js/pages.js",
    "hnstv-web/js/components.js",
    "hnstv-web/js/auth.js",
    "hnstv-web/js/courses.js",
    "hnstv-web/js/admin.js",
    "hnstv-web/js/youtube-api.js",
    "hnstv-web/js/code.js",
    "hnstv-web/js/zip.js",
    "hnstv-web/js/icons.js",
    "hnstv-web/sw.js",
    "hnstv-web/manifest.webmanifest",
    "hnstv-web/data/channel.js",
    "hnstv-web/data/channel.json",
    "hnstv-web/firebase/firestore.rules",
    "hnstv-web/firebase/README.md",
    "hnstv-web/README.md",
    "hnstv-web/images/logo.svg"
  ];
  var NOTES = {
    "hnstv-web/index.html": "Website ka HTML \u2014 header, menu, footer, mobile tabs (pages JavaScript banata hai)",
    "hnstv-web/js/config.js": "\u2699\uFE0F Saari settings: channel, Easypaisa, paid courses, admin, Firebase, YouTube API key",
    "hnstv-web/css/style.css": "Poora design \u2014 rang, layout, mobile, admin",
    "hnstv-web/js/app.js": "Shuruaat \u2014 router, header search, buttons, install",
    "hnstv-web/js/core.js": "Data, helpers, search, Meri List, history, PWA",
    "hnstv-web/js/backend.js": "\u2601\uFE0F Firebase (cloud) ya local \u2014 accounts, sawal, payments, course access, catalog",
    "hnstv-web/js/pages.js": "Home, Videos, Shorts, Series, Watch, Live, Posts, App, About\u2026",
    "hnstv-web/js/components.js": "Cards, YouTube player, shorts player, posts, sawal box, install section",
    "hnstv-web/js/auth.js": "\u{1F510} Login, Sign Up, Logout, Forgot Password",
    "hnstv-web/js/courses.js": "\u{1F4B0} Paid Videos folder, course page, \u{1F4B3} Easypaisa payment page",
    "hnstv-web/js/admin.js": "\u{1F6E0} Admin panel \u2014 payments manzoori, course access, users, sawalat, data refresh",
    "hnstv-web/js/youtube-api.js": "\u{1F4E1} YouTube Data API se data refresh (browser se)",
    "hnstv-web/js/code.js": "Yahi 'Source Code' page",
    "hnstv-web/js/zip.js": "ZIP file banane ka code",
    "hnstv-web/js/icons.js": "Saare icons (SVG)",
    "hnstv-web/sw.js": "Service Worker \u2014 mobile app install aur offline",
    "hnstv-web/manifest.webmanifest": "App ka naam/icon (install ke liye)",
    "hnstv-web/data/channel.js": "Channel ka data \u2014 Admin \u2192 Data refresh se naya banta hai",
    "hnstv-web/data/channel.json": "Wahi data JSON mein (reference)",
    "hnstv-web/firebase/firestore.rules": "Firebase database ki security rules",
    "hnstv-web/firebase/README.md": "Firebase setup ka tareeqa (10 minute)",
    "hnstv-web/README.md": "Poori guide \u2014 hosting, Firebase, admin, live, app",
    "hnstv-web/images/logo.svg": "Backup logo",
    "hnstv-web/js/bundle.js": "Sirf double-click (file://) ke liye \u2014 js/ files ka ek pack"
  };
  var GROUPS = [
    { title: "\u{1F4C4} HTML", sub: "Website ka dhancha", test: (p) => p === `${ROOT}index.html` },
    { title: "\u2699\uFE0F Settings", sub: "Ek file \u2014 channel, Easypaisa, courses, admin, Firebase", test: (p) => p === `${ROOT}js/config.js` },
    { title: "\u{1F3A8} CSS (Design)", sub: "Rang, layout aur mobile design", test: (p) => p.startsWith(`${ROOT}css/`) },
    { title: "\u26A1 JavaScript", sub: "Website ka dimagh \u2014 pages, player, accounts, payments", test: (p) => p.startsWith(`${ROOT}js/`) || p === `${ROOT}sw.js` },
    { title: "\u{1F4CA} Data & App files", sub: "Channel data, manifest", test: (p) => p.startsWith(`${ROOT}data/`) || p.endsWith(".webmanifest") },
    { title: "\u2601\uFE0F Firebase", sub: "Cloud accounts/payments ke liye rules aur guide", test: (p) => p.startsWith(`${ROOT}firebase/`) },
    { title: "\u{1F4D8} Guide & Logo", sub: "README aur backup logo", test: (p) => p === `${ROOT}README.md` || p.startsWith(`${ROOT}images/`) },
    { title: "\u{1F4C4} Other files", sub: "Baaki files", test: () => true }
  ];
  var LANG_LABEL = { html: "HTML", css: "CSS", js: "JS", mjs: "JS", java: "JAVA", xml: "XML", sh: "SH", bat: "BAT", txt: "TXT", md: "MD", json: "JSON", ts: "TS", svg: "SVG", rules: "RULES" };
  var MIME = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", svg: "image/svg+xml", apk: "application/vnd.android.package-archive" };
  var baseName = (p) => p.split("/").pop();
  var dirName = (p) => p.slice(0, p.length - baseName(p).length);
  var extOf = (p) => {
    const m = baseName(p).match(/\.([a-z0-9]+)$/i);
    return m ? m[1].toLowerCase() : "";
  };
  var kb = (n) => n < 1024 ? `${n} B` : `${(n / 1024).toFixed(1)} KB`;
  var fmt = (n) => n.toLocaleString("en-US");
  function langOf(path) {
    const ext = { webmanifest: "json", tsx: "ts", mjs: "js" }[extOf(path)] || extOf(path);
    return LANG_LABEL[ext] ? ext : "txt";
  }
  function prepare(list) {
    const enc = new TextEncoder();
    const rank = (p) => {
      const i = ORDER.indexOf(p);
      return i < 0 ? ORDER.length : i;
    };
    return list.map((f) => {
      const newlines = (f.content.match(/\n/g) || []).length;
      return {
        ...f,
        name: baseName(f.path),
        lang: langOf(f.path),
        lines: f.content.endsWith("\n") || !f.content ? newlines : newlines + 1,
        bytes: enc.encode(f.content).length,
        note: NOTES[f.path] || ""
      };
    }).sort((a, b) => rank(a.path) - rank(b.path) || a.path.localeCompare(b.path));
  }
  function binNote(p) {
    if (p.endsWith(".apk")) return "Android app \u2014 mobile mein install karein";
    if (p.includes("/icons/")) return "Mobile app (install) ka icon";
    if (p.endsWith("hero.jpg")) return "Home page ki badi tasveer";
    return "";
  }
  var dataSize = (url) => {
    const comma = url.indexOf(",");
    return url.startsWith("data:") && comma > 0 ? Math.floor((url.length - comma - 1) * 3 / 4) : 0;
  };
  function treeHTML(entries) {
    const root = { dirs: /* @__PURE__ */ new Map(), files: [] };
    for (const e of entries) {
      const parts = e.path.slice(ROOT.length).split("/");
      let node = root;
      for (const dir of parts.slice(0, -1)) {
        if (!node.dirs.has(dir)) node.dirs.set(dir, { dirs: /* @__PURE__ */ new Map(), files: [] });
        node = node.dirs.get(dir);
      }
      node.files.push({ name: parts[parts.length - 1], target: e.target });
    }
    const rows = [`<div class="tree-row tree-dir">hnstv-web/</div>`];
    const walk = (node, prefix) => {
      const items = [
        ...[...node.dirs.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([name, child]) => ({ name, child })),
        ...[...node.files].sort((a, b) => a.name.localeCompare(b.name))
      ];
      items.forEach((it, i) => {
        const last = i === items.length - 1;
        const branch = `<span class="tree-pre">${prefix}${last ? "\u2514\u2500\u2500 " : "\u251C\u2500\u2500 "}</span>`;
        if (it.child) {
          rows.push(`<div class="tree-row">${branch}<span class="tree-dir">${esc(it.name)}/</span></div>`);
          walk(it.child, `${prefix}${last ? "    " : "\u2502   "}`);
        } else {
          rows.push(`<div class="tree-row">${branch}<button type="button" data-code="jump" data-target="${it.target}">${esc(it.name)}</button></div>`);
        }
      });
    };
    walk(root, "");
    return rows.join("");
  }
  function fileCard(f, i) {
    return `<article class="card code-file" id="cf-${i}">
    <header class="cf-head">
      <span class="cf-lang lang-${f.lang}">${LANG_LABEL[f.lang]}</span>
      <div class="cf-info">
        <p class="cf-path">${esc(dirName(f.path))}<b>${esc(f.name)}</b></p>
        <p class="cf-meta">${fmt(f.lines)} lines \u2022 ${kb(f.bytes)}</p>
        ${f.note ? `<p class="cf-note">${esc(f.note)}</p>` : ""}
      </div>
    </header>
    <div class="cf-actions">
      <button type="button" class="btn btn-red" data-code="copy" data-i="${i}">${icon("copy")} <span>Copy</span></button>
      <button type="button" class="btn btn-soft" data-code="view" data-i="${i}">${icon("eye")} <span>Code dekhein</span></button>
      <button type="button" class="btn btn-soft" data-code="download" data-i="${i}">${icon("download")} <span>Download</span></button>
    </div>
    <pre class="code-view" hidden></pre>
  </article>`;
  }
  function binRow(b, j) {
    const name = baseName(b.path);
    const isImage = /\.(png|jpe?g)$/i.test(name);
    const size = dataSize(b.url);
    return `<div class="card bin-row" id="cb-${j}">
    ${isImage ? `<img class="bin-thumb" src="${esc(b.url)}" alt="" loading="lazy">` : `<span class="bin-thumb">${icon("smartphone")}</span>`}
    <div class="cf-info">
      <p class="cf-path">${esc(dirName(b.path))}<b>${esc(name)}</b></p>
      <p class="cf-meta">${size ? `${kb(size)} \u2022 ` : ""}${esc(binNote(b.path))}</p>
    </div>
    <button type="button" class="btn btn-soft" data-code="bin" data-j="${j}">${icon("download")} <span>Download</span></button>
  </div>`;
  }
  function saveFile(name, data, type = "application/octet-stream") {
    const blob = data instanceof Blob ? data : new Blob([data], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 6e4);
  }
  function unavailable() {
    return {
      title: "Source Code \u2503 HNS TV",
      html: `<div class="container" style="padding:80px 16px">${emptyState(
        "\u{1F4BB}",
        "Source code yahan nahi dikhaya jata",
        "Yeh page sirf preview website par har file ka code dikhata hai.",
        `<a class="btn btn-navy" href="${href("/")}">Home</a>`
      )}</div>`
    };
  }
  function codePage() {
    const src = state.source;
    if (!src || !src.files || !src.files.length) return unavailable();
    const files = prepare(src.files);
    const bins = (src.binaries || []).filter((b) => b && b.url).sort((a, b) => a.path.localeCompare(b.path));
    const totalLines = files.reduce((n, f) => n + f.lines, 0);
    const totalBytes = files.reduce((n, f) => n + f.bytes, 0);
    const groups = GROUPS.map((g) => ({ ...g, items: [] }));
    files.forEach((f, i) => groups.find((g) => g.test(f.path)).items.push(i));
    const copyAllFiles = files.filter((f) => !/\/channel\.(json|js)$/.test(f.path));
    const tree = treeHTML([
      ...files.map((f, i) => ({ path: f.path, target: `cf-${i}` })).filter((e) => e.path.startsWith(ROOT)),
      ...bins.map((b, j) => ({ path: b.path, target: `cb-${j}` })).filter((e) => e.path.startsWith(ROOT))
    ]);
    const allText = () => {
      const line = "=".repeat(72);
      const head = `HNS TV \u2014 poori website ka source code (${copyAllFiles.length} files)
Har file ko usi naam aur usi folder mein save karein.

`;
      return head + copyAllFiles.map((f) => `${line}
\u{1F4C4} FILE: ${f.path}
${line}
${f.content.replace(/\s+$/, "")}
`).join("\n");
    };
    const buildZip = async () => {
      const entries = files.filter((f) => f.path.startsWith(ROOT)).map((f) => ({
        name: f.path,
        data: f.path.endsWith(".bat") ? f.content.replace(/\r?\n/g, "\r\n") : f.content,
        exec: f.path.endsWith(".sh")
      }));
      for (const b of bins) {
        if (b.path.startsWith(ROOT)) entries.push({ name: b.path, data: await bytesFromUrl(b.url) });
      }
      return makeZip(entries);
    };
    const html = `<div data-code-page>
    ${pageHero(
      "HNS TV Source Code",
      `Poora Code \u2014 <span class="text-gradient">HTML \xB7 CSS \xB7 JavaScript</span> \u{1F4BB}`,
      `${files.length} files \u2022 ${fmt(totalLines)} lines \u2022 ${kb(totalBytes)} \u2014 har file ke saath <b>Copy</b> button. Copy karein aur apne computer par usi naam ki file mein Paste karein.`,
      `<div class="code-actions">
        <button type="button" class="btn btn-gradient btn-lg" data-code="zip">${icon("download")} <span>Poora Project ZIP</span></button>
        <button type="button" class="btn btn-ghost btn-lg" data-code="copy-all">${icon("copy")} <span>Sab code ek saath Copy</span></button>
        <button type="button" class="btn btn-ghost btn-lg" data-code="download-all">${icon("download")} <span>ALL-CODE.txt</span></button>
      </div>`
    )}
    <div class="container mt-8 code-layout">
      <aside class="code-side">
        <div class="card code-box">
          <h2>\u{1F4DD} Copy-Paste kaise karein</h2>
          <ol class="steps">
            <li>Computer par ek folder banayein: <b>hnstv-web</b></li>
            <li>Neeche har file ka laal <b>Copy</b> button dabayein</li>
            <li>Notepad / VS Code mein nayi file banayein \u2014 <b>bilkul wahi naam aur wahi folder</b> (jaise <code>css/style.css</code>) \u2014 Paste karke Save karein</li>
            <li>Tasveerein aur icons neeche se <b>Download</b> karein \u2014 ya seedha upar se <b>ZIP</b> le lein (sab kuch tayyar)</li>
            <li>Sab files ho jayein to folder kisi bhi hosting (GitHub Pages / Netlify / cPanel) par upload karein \u2014 ya VS Code "Live Server" se kholein \u2705</li>
          </ol>
          <p class="code-tip">\u{1F4A1} Notepad mein Save karte waqt <b>"Save as type: All Files"</b> aur <b>Encoding: UTF-8</b> chunein \u2014 warna file ka naam <code>app.js.txt</code> ban jayega aur Urdu likhai kharab ho jayegi.</p>
        </div>
        <details class="card code-box code-tree" open>
          <summary><h2>\u{1F4C1} Folder ka naqsha <span class="muted small">(naam par tap \u2192 file)</span></h2></summary>
          <div class="tree">${tree}</div>
        </details>
      </aside>
      <div class="code-main">
        ${groups.filter((g) => g.items.length).map(
      (g) => `<section class="code-group">
              <div class="code-group-head"><h2>${g.title}</h2><p>${esc(g.sub)}</p></div>
              ${g.items.map((i) => fileCard(files[i], i)).join("")}
            </section>`
    ).join("")}
        ${bins.length ? `<section class="code-group">
          <div class="code-group-head"><h2>\u{1F4E6} Tasveerein, Icons aur APK</h2><p>Yeh text nahi \u2014 inhein Download karein aur isi folder mein rakhein</p></div>
          ${bins.map(binRow).join("")}
          <p class="code-tip">\u{1F4A1} Poora project ZIP mein sab kuch tayyar hai \u2014 extract karke <code>index.html</code> double-click karein ya kisi bhi hosting par upload karein.</p>
        </section>` : ""}
      </div>
    </div>
  </div>`;
    return {
      title: "Source Code (HTML \xB7 CSS \xB7 JavaScript) \u2503 HNS TV",
      html,
      mount(root) {
        const page = root.querySelector("[data-code-page]");
        const flash = (btn, label) => {
          const span = btn.querySelector("span");
          const old = span ? span.textContent : "";
          btn.classList.add("copied");
          if (span) span.textContent = label;
          setTimeout(() => {
            btn.classList.remove("copied");
            if (span) span.textContent = old;
          }, 2e3);
        };
        page.addEventListener("click", async (e) => {
          const b = e.target.closest("[data-code]");
          if (!b) return;
          const act = b.dataset.code;
          const f = b.dataset.i !== void 0 ? files[Number(b.dataset.i)] : null;
          try {
            if (act === "copy") {
              await copyText(f.content, `\u2705 ${f.name} copy ho gayi \u2014 ab Paste karein`);
              flash(b, "Copied \u2713");
            } else if (act === "view") {
              const pre = b.closest(".code-file").querySelector(".code-view");
              if (!pre.dataset.ready) {
                pre.textContent = f.content;
                pre.dataset.ready = "1";
              }
              pre.hidden = !pre.hidden;
              b.querySelector("span").textContent = pre.hidden ? "Code dekhein" : "Band karein";
            } else if (act === "download") {
              saveFile(f.name, f.content, "text/plain;charset=utf-8");
            } else if (act === "jump") {
              const el = page.querySelector(`#${b.dataset.target}`);
              if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "start" });
                el.classList.add("flash");
                setTimeout(() => el.classList.remove("flash"), 1600);
              }
            } else if (act === "copy-all") {
              await copyText(allText(), `\u2705 Sab ${copyAllFiles.length} files ka code copy ho gaya`);
              flash(b, "Copied \u2713");
            } else if (act === "download-all") {
              saveFile("HNS-TV-ALL-CODE.txt", allText(), "text/plain;charset=utf-8");
            } else if (act === "zip") {
              const span = b.querySelector("span");
              b.disabled = true;
              span.textContent = "ZIP ban rahi hai\u2026";
              try {
                saveFile("HNS-TV-website.zip", await buildZip());
                toast("\u{1F4E6} ZIP download ho rahi hai \u2014 extract karke index.html kholein");
              } finally {
                b.disabled = false;
                span.textContent = "Poora Project ZIP";
              }
            } else if (act === "bin") {
              const x = bins[Number(b.dataset.j)];
              saveFile(baseName(x.path), await bytesFromUrl(x.url), MIME[extOf(x.path)]);
            }
          } catch (err) {
            console.error(err);
            toast("\u26A0\uFE0F Yeh kaam nahi ho saka \u2014 dobara koshish karein");
          }
        });
      }
    };
  }

  // js/youtube-api.js
  var API = "https://www.googleapis.com/youtube/v3";
  async function yt(key, endpoint, params) {
    const url = new URL(`${API}/${endpoint}`);
    url.search = new URLSearchParams({ ...params, key }).toString();
    const res = await fetch(url);
    const j = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = j.error && j.error.message || `HTTP ${res.status}`;
      throw new Error(/API key not valid|keyInvalid/i.test(msg) ? "YouTube API key ghalat hai" : /quota/i.test(msg) ? "Aaj ka YouTube API quota khatam \u2014 kal dobara" : /not been used|disabled/i.test(msg) ? "Google Cloud mein 'YouTube Data API v3' enable karein" : msg);
    }
    return j;
  }
  async function allPages(key, endpoint, params, max = 20) {
    const items = [];
    let pageToken;
    for (let i = 0; i < max; i++) {
      const j = await yt(key, endpoint, { ...params, maxResults: 50, ...pageToken ? { pageToken } : {} });
      items.push(...j.items || []);
      pageToken = j.nextPageToken;
      if (!pageToken) break;
    }
    return items;
  }
  var chunk = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));
  var num = (v) => Number(v || 0);
  function isoDuration(iso) {
    const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(iso || "");
    if (!m) return { text: "", sec: 0 };
    const h = num(m[1]), mi = num(m[2]), s = num(m[3]);
    const sec = h * 3600 + mi * 60 + s;
    const text = h ? `${h}:${String(mi).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${mi}:${String(s).padStart(2, "0")}`;
    return { text, sec };
  }
  var compact = (n) => {
    n = num(n);
    if (n >= 1e6) return `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
    if (n >= 1e3) return `${(n / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
    return String(n);
  };
  function toVideo(v) {
    const { text, sec } = isoDuration(v.contentDetails && v.contentDetails.duration);
    const title = v.snippet.title;
    const live = v.liveStreamingDetails && (v.liveStreamingDetails.actualStartTime || v.liveStreamingDetails.scheduledStartTime);
    const short = sec > 0 && sec <= 60 && !live;
    return {
      id: v.id,
      title,
      clean: cleanTitle(title),
      kind: live ? "live" : short ? "short" : "video",
      views: num(v.statistics && v.statistics.viewCount),
      date: v.snippet.publishedAt,
      duration: text,
      topics: topicsOf(title),
      ...v.status && v.status.embeddable === false ? { embed: false } : {},
      ...v.status && v.status.privacyStatus && v.status.privacyStatus !== "public" ? { privacy: v.status.privacyStatus } : {}
    };
  }
  async function videoDetails(key, ids) {
    const out = [];
    for (const part of chunk(ids, 50)) {
      const j = await yt(key, "videos", { part: "snippet,contentDetails,statistics,status,liveStreamingDetails", id: part.join(",") });
      out.push(...(j.items || []).map(toVideo));
    }
    return out;
  }
  async function playlistVideoIds(key, playlistId) {
    const items = await allPages(key, "playlistItems", { part: "snippet,status", playlistId });
    const ids = [];
    let hidden = 0;
    for (const it of items) {
      const st = it.status && it.status.privacyStatus;
      const title = it.snippet && it.snippet.title;
      if (st === "private" || title === "Private video" || title === "Deleted video") hidden++;
      else if (it.snippet && it.snippet.resourceId && it.snippet.resourceId.videoId) ids.push(it.snippet.resourceId.videoId);
    }
    return { ids: [...new Set(ids)], hidden };
  }
  async function fetchCatalog(key, { onProgress = () => {
  }, previous = {} } = {}) {
    if (!key) throw new Error("YouTube API key likhein (config.js \u2192 youtubeApiKey)");
    const channelId = CONFIG.channel.id;
    onProgress("Channel ki maloomat\u2026");
    const ch = await yt(key, "channels", { part: "snippet,statistics,contentDetails,brandingSettings", id: channelId });
    const c = ch.items && ch.items[0];
    if (!c) throw new Error("Channel nahi mila \u2014 config.js mein channel.id check karein");
    const uploads = c.contentDetails.relatedPlaylists.uploads;
    onProgress("Videos ki list\u2026");
    const upl = await allPages(key, "playlistItems", { part: "snippet", playlistId: uploads }, 40);
    const uploadIds = [...new Set(upl.map((i) => i.snippet.resourceId.videoId))];
    onProgress(`${uploadIds.length} videos ki tafseel\u2026`);
    const videos = (await videoDetails(key, uploadIds)).filter((v) => !v.privacy);
    onProgress("Playlists (series)\u2026");
    const pls = await allPages(key, "playlists", { part: "snippet,contentDetails", channelId });
    const series = [];
    const paidIds = new Set(CONFIG.paidCourses.map((p) => p.id));
    for (const p of pls) {
      if (paidIds.has(p.id)) continue;
      onProgress(`Series: ${p.snippet.title}`);
      const { ids } = await playlistVideoIds(key, p.id);
      const known = new Set(videos.map((v) => v.id));
      const video_ids = ids.filter((id) => known.has(id));
      if (!video_ids.length) continue;
      const meta = CONFIG.seriesMeta[p.id] || {};
      series.push({
        id: p.id,
        slug: meta.slug || p.snippet.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || p.id.toLowerCase(),
        name: meta.name || p.snippet.title,
        urdu: meta.urdu || "",
        emoji: meta.emoji || "\u{1F4FA}",
        title: p.snippet.title,
        description: (p.snippet.description || "").trim(),
        thumb: ((p.snippet.thumbnails || {}).high || (p.snippet.thumbnails || {}).default || {}).url || "",
        video_ids
      });
    }
    const order = Object.keys(CONFIG.seriesMeta);
    series.sort((a, b) => (order.indexOf(a.id) === -1 ? 999 : order.indexOf(a.id)) - (order.indexOf(b.id) === -1 ? 999 : order.indexOf(b.id)));
    onProgress("Paid courses\u2026");
    const courses = [];
    const courseVideos = {};
    for (const pc of CONFIG.paidCourses) {
      try {
        const info = await yt(key, "playlists", { part: "snippet,status", id: pc.id });
        const pl = info.items && info.items[0];
        const { ids, hidden } = await playlistVideoIds(key, pc.id);
        const vids = ids.length ? await videoDetails(key, ids) : [];
        const playable = vids.filter((v) => !v.privacy || v.privacy === "unlisted");
        courseVideos[pc.slug] = playable;
        courses.push({
          id: pc.id,
          slug: pc.slug,
          name: pc.name,
          urdu: pc.urdu,
          emoji: pc.emoji,
          price: pc.price,
          currency: CONFIG.payment.currency,
          title: pl ? pl.snippet.title : pc.name,
          description: pl ? (pl.snippet.description || "").trim() : "",
          visibility: pl && pl.status ? pl.status.privacyStatus : "",
          hidden_count: hidden,
          status: playable.length ? "ready" : hidden ? "private" : "empty",
          count: playable.length || hidden,
          titles: playable.map((v) => v.clean),
          durations: playable.map((v) => v.duration)
        });
      } catch (e) {
        courses.push({ id: pc.id, slug: pc.slug, name: pc.name, urdu: pc.urdu, emoji: pc.emoji, price: pc.price, currency: CONFIG.payment.currency, status: "error", error: e.message, count: 0, titles: [], durations: [] });
      }
    }
    const paidVideoIds = new Set(Object.values(courseVideos).flat().map((v) => v.id));
    const banner = c.brandingSettings && c.brandingSettings.image && c.brandingSettings.image.bannerExternalUrl;
    const catalog = {
      generated_at: (/* @__PURE__ */ new Date()).toISOString(),
      channel: {
        id: channelId,
        handle: CONFIG.channel.handle,
        name: CONFIG.channel.name,
        url: `https://www.youtube.com/${CONFIG.channel.handle}`,
        title: c.snippet.title,
        description: c.snippet.description,
        avatar: ((c.snippet.thumbnails || {}).high || (c.snippet.thumbnails || {}).default || {}).url || "",
        banner: banner ? `${banner}=w1707-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj` : (previous.channel || {}).banner || "",
        subscribers: compact(c.statistics.subscriberCount),
        views: num(c.statistics.viewCount).toLocaleString("en-US"),
        joined: new Date(c.snippet.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
        country: c.snippet.country || "",
        videos_count: num(c.statistics.videoCount)
      },
      topics: CONFIG.topics.map(({ slug, name, urdu, emoji }) => ({ slug, name, urdu, emoji })),
      series,
      videos: videos.filter((v) => !paidVideoIds.has(v.id)).sort((a, b) => String(b.date).localeCompare(String(a.date))),
      posts: previous.posts || [],
      // community posts API mein nahi hoti — purani rehti hain
      courses,
      payment: { ...CONFIG.payment }
    };
    onProgress(`\u2705 ${catalog.videos.length} videos, ${series.length} series, ${courses.length} courses`);
    return { catalog, courseVideos };
  }
  var channelJsText = (catalog) => `/* HNS TV \u2014 channel data (Admin \u2192 Data refresh se bana) ${catalog.generated_at} */
window.HNSTV_DATA = ${JSON.stringify(catalog)};
`;

  // js/admin.js
  var isAdmin = () => !!(state.user && (state.user.admin || isAdminEmail(state.user.email)));
  var fmtDate = (s) => s ? String(s).slice(0, 16).replace("T", " ") : "\u2014";
  var courseName = (slug) => (findCourse(slug) || {}).name || slug;
  function adminPage(query) {
    if (!isAdmin()) return loginGate();
    const tab = ["payments", "access", "users", "questions", "data"].includes(query.get("tab")) ? query.get("tab") : "payments";
    const html = `
    ${pageHero("HNS TV Admin", `Admin <span class="text-gradient">Panel</span>`, `${esc(state.user.name)} \u2022 ${backend.mode === "firebase" ? "\u2601\uFE0F Firebase (cloud)" : "\u{1F4BE} Local mode \u2014 sirf is device ka data"}`)}
    <div class="container mt-8 admin-wrap">
      <nav class="pills admin-tabs">
        ${[["payments", "\u{1F4B3} Payments"], ["access", "\u{1F393} Course access"], ["users", "\u{1F465} Users"], ["questions", "\u{1F4AC} Sawalat"], ["data", "\u{1F4E1} Data refresh"]].map(([id, l]) => `<a class="pill${tab === id ? " active" : ""}" href="${href(`/admin?tab=${id}`)}">${l}</a>`).join("")}
      </nav>
      <div class="admin-stats admin-stats-js" data-stats></div>
      <section class="admin-section" data-pane>${`<div class="loading"><div class="spinner"></div><p>Load ho raha hai\u2026</p></div>`}</section>
      ${backend.mode !== "firebase" ? `<p class="admin-local-note">\u2139\uFE0F <b>Local mode:</b> accounts, payments aur sawal sirf isi browser mein hain. Sab devices par asli system ke liye <code>js/config.js</code> mein Firebase set karein (free) \u2014 tareeqa README mein.</p>` : ""}
    </div>`;
    return { title: "Admin Panel \u2503 HNS TV", html, mount: (root) => mountAdmin(root, tab) };
  }
  function loginGate() {
    const fb = backend.mode === "firebase";
    return {
      title: "Admin Login \u2503 HNS TV",
      html: `<div class="auth-page"><div class="auth-main"><div class="card auth-card">
      <div class="auth-head"><span class="auth-head-icon">${icon("shield-check")}</span><h1>Admin Login</h1><p>${fb ? "Admin email wale account se login karein" : "Admin password likhein"}</p></div>
      ${fb ? `<div class="auth-form mt-6">${isLoggedIn() ? `<div class="auth-error">Yeh account (${esc(state.user.email)}) admin nahi \u2014 config.js \u2192 adminEmails mein add karein.</div>` : ""}<a class="btn btn-red btn-lg" href="${href("/login?next=%2Fadmin")}">${icon("log-in")} Login</a></div>` : `<form class="auth-form" data-admin-login novalidate>
            <label class="auth-field"><span>Admin password</span><div class="auth-input pw"><input name="password" type="password" placeholder="config.js \u2192 adminPassword" required autocomplete="current-password"><button type="button" class="pw-toggle" data-action="toggle-password">${icon("eye")}</button></div></label>
            <div class="auth-error" role="alert" hidden></div>
            <button type="submit" class="btn btn-red btn-lg">${icon("log-in")} Admin Panel kholein</button>
          </form>`}
      <p class="auth-foot"><a class="auth-link" href="${href("/")}">\u2190 Home</a></p>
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
      }
    };
  }
  async function mountAdmin(root, tab) {
    const pane = root.querySelector("[data-pane]");
    const statsEl = root.querySelector("[data-stats]");
    const draw = { payments: drawPayments, access: drawAccess, users: drawUsers, questions: drawQuestions, data: drawData }[tab];
    const refresh = async () => {
      try {
        await draw(pane, refresh);
      } catch (e) {
        pane.innerHTML = emptyState("\u26A0\uFE0F", "Load nahi hua", e.message);
      }
    };
    try {
      const [pending, grants, users] = await Promise.all([backend.payments.list("pending"), backend.courses.grants(), backend.users.list()]);
      statsEl.innerHTML = [[users.length, "\u{1F465} Users"], [pending.length, "\u{1F4B3} Payments baaqi", pending.length > 0], [grants.length, "\u{1F393} Course access"], [state.videos.length, "Videos"]].map(([n, l, hi]) => `<div class="card admin-stat${hi ? " highlight" : ""}"><b>${n}</b><span>${l}</span></div>`).join("");
    } catch {
      statsEl.innerHTML = "";
    }
    await refresh();
  }
  async function drawPayments(pane, refresh) {
    const show = pane.dataset.show || "pending";
    const list = await backend.payments.list(show === "all" ? "all" : "pending");
    pane.innerHTML = `<div class="admin-panel-head"><h2>\u{1F4B3} Payment requests (${list.length})</h2>
      <div class="pills"><button type="button" class="pill${show === "pending" ? " active" : ""}" data-show="pending">Tasdeeq baaqi</button><button type="button" class="pill${show === "all" ? " active" : ""}" data-show="all">Sab</button></div></div>
    <div class="admin-users">${list.length ? list.map((p) => `<div class="card admin-user${p.status === "pending" ? " pending" : ""}">
      <div class="admin-user-info"><b>${esc(p.name || "")} <span class="muted">(${esc(p.email || "")})</span> \u2192 ${esc(courseName(p.course))}</b>
        <span>Rs ${Number(p.amount || 0).toLocaleString("en-US")} \u2022 Easypaisa se: <b>${esc(p.sender_number || "")}</b> \u2022 TID: <b>${esc(p.tid || "")}</b>${p.note ? ` \u2022 "${esc(p.note)}"` : ""}</span>
        <small>${fmtDate(p.created_at)} \u2022 ${p.status === "pending" ? '<span class="tag tag-red">Tasdeeq baaqi</span>' : p.status === "approved" ? '<span class="tag tag-green">Manzoor \u2713</span>' : '<span class="tag">Reject</span>'} \u2014 pehle apne Easypaisa app mein check karein ke raqam aayi hai.</small></div>
      ${p.status === "pending" ? `<div class="admin-user-actions"><button type="button" class="btn btn-navy btn-sm" data-review="${esc(p.id)}" data-ok="1">\u2705 Approve \u2014 course kholein</button><button type="button" class="btn btn-soft btn-sm" data-review="${esc(p.id)}" data-ok="0">\u2716 Reject</button></div>` : ""}
    </div>`).join("") : `<p class="muted small">Koi payment request nahi. User payment page par "Maine pay kar diya" form bharta hai to yahan aati hai.</p>`}</div>`;
    pane.onclick = async (e) => {
      const s = e.target.closest("[data-show]");
      if (s) {
        pane.dataset.show = s.dataset.show;
        return refresh();
      }
      const r = e.target.closest("[data-review]");
      if (!r) return;
      if (r.dataset.ok === "0" && !confirm("Yeh payment reject karein?")) return;
      r.disabled = true;
      try {
        await backend.payments.review(r.dataset.review, r.dataset.ok === "1");
        toast(r.dataset.ok === "1" ? "\u2705 Payment manzoor \u2014 course khul gaya" : "Payment reject kar di gayi");
        refresh();
      } catch (ex) {
        toast(`\u274C ${ex.message}`);
        r.disabled = false;
      }
    };
  }
  async function drawAccess(pane, refresh) {
    const grants = await backend.courses.grants();
    pane.innerHTML = `<h2>\u{1F393} Course access</h2>
    <form class="admin-grant mt-6" data-grant>
      <input class="input" type="email" name="email" placeholder="User ka email (jo website par register hai)" required>
      <select class="input" name="course">${CONFIG.paidCourses.map((c) => `<option value="${esc(c.slug)}">${c.emoji} ${esc(c.name)} \u2014 ${formatPrice({ ...c, currency: CONFIG.payment.currency })}</option>`).join("")}</select>
      <button class="btn btn-red">\u{1F513} Access dein</button>
    </form>
    <h3 class="admin-sub">Kis ke paas kaunsa course hai (${grants.length})</h3>
    <div class="admin-users">${grants.length ? grants.map((g) => `<div class="card admin-user"><div class="admin-user-info"><b>${esc(g.name || "")} <span class="muted">(${esc(g.email || g.uid || "")})</span></b><span>${esc(courseName(g.course))} \u2022 ${g.source === "payment" ? "payment se" : "admin ne diya"} \u2022 ${fmtDate(g.granted_at)}</span></div>
      <button type="button" class="btn btn-soft btn-sm" data-revoke="${esc(g.id)}">Wapas lein</button></div>`).join("") : `<p class="muted small">Abhi kisi ke paas paid course nahi.</p>`}</div>`;
    pane.querySelector("[data-grant]").addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.target;
      try {
        await backend.courses.grant(f.elements.namedItem("email").value.trim().toLowerCase(), f.elements.namedItem("course").value);
        toast("\u2705 Course khol diya gaya");
        refresh();
      } catch (ex) {
        toast(`\u274C ${ex.message}`);
      }
    });
    pane.onclick = async (e) => {
      const r = e.target.closest("[data-revoke]");
      if (!r || !confirm("Access wapas lein?")) return;
      try {
        await backend.courses.revoke(r.dataset.revoke);
        toast("Access wapas le liya");
        refresh();
      } catch (ex) {
        toast(`\u274C ${ex.message}`);
      }
    };
  }
  async function drawUsers(pane) {
    const users = await backend.users.list();
    pane.innerHTML = `<h2>\u{1F465} Users (${users.length})</h2>
    <div class="admin-users mt-6">${users.length ? users.map((u) => `<div class="card admin-user"><span class="admin-user-avatar">${esc((u.name || "?").charAt(0).toUpperCase())}</span>
      <div class="admin-user-info"><b>${esc(u.name || "")}${u.admin ? ' <span class="tag tag-green">admin</span>' : ""}</b><span>${esc(u.email || "")}</span><small>Joined: ${fmtDate(u.created_at)}${u.last_login ? ` \u2022 Last login: ${fmtDate(u.last_login)}` : ""}</small></div></div>`).join("") : `<p class="muted small">Abhi koi user nahi.</p>`}</div>
    <p class="muted small mt-6">${backend.mode === "firebase" ? "Password reset / account delete: Firebase Console \u2192 Authentication \u2192 Users." : "Local mode: yeh sirf is browser ke accounts hain."}</p>`;
  }
  async function drawQuestions(pane, refresh) {
    const all = await backend.questions.all();
    const show = pane.dataset.show || "pending";
    const list = show === "all" ? all : all.filter((q) => !q.answer);
    pane.innerHTML = `<div class="admin-panel-head"><h2>\u{1F4AC} Sawalat (${list.length})</h2>
      <div class="pills"><button type="button" class="pill${show === "pending" ? " active" : ""}" data-show="pending">Jawab baaqi</button><button type="button" class="pill${show === "all" ? " active" : ""}" data-show="all">Sab</button></div></div>
    <div class="admin-section">${list.length ? list.map((q) => {
      const v = state.map.get(q.video_id);
      return `<article class="card admin-q"><a class="admin-q-video" href="${href(v && v.kind === "short" ? `/shorts?v=${q.video_id}` : `/watch/${q.video_id}`)}"><img src="https://i.ytimg.com/vi/${esc(q.video_id)}/mqdefault.jpg" alt="" loading="lazy"><span dir="auto">${esc(v ? v.clean : q.video_id)}</span></a>
        <div class="admin-q-body"><p class="qa-head"><b>${esc(q.name || "Guest")}</b> <span class="muted small">\u2022 ${timeAgo(q.created_at)}</span> ${q.answer ? '<span class="tag tag-green">Jawab diya gaya</span>' : '<span class="tag tag-red">Jawab baaqi</span>'}</p>
          <p class="qa-text" dir="auto">${esc(q.question)}</p>
          <form class="admin-answer" data-answer="${esc(q.id)}"><textarea name="answer" rows="3" dir="auto" class="input" placeholder="Jawab likhein\u2026 / \u062C\u0648\u0627\u0628 \u0644\u06A9\u06BE\u06CC\u06BA">${esc(q.answer || "")}</textarea><button class="btn btn-navy">${q.answer ? "Jawab Update Karein" : "Jawab Bhejein"}</button></form>
          <button type="button" class="btn btn-soft btn-sm" data-delete="${esc(q.id)}">\u{1F5D1} Delete</button></div></article>`;
    }).join("") : emptyState("\u2705", "Koi sawal baaqi nahi", "Jab log kisi video ke neeche sawal poochenge, woh yahan aayenge.")}</div>`;
    pane.onclick = async (e) => {
      const s = e.target.closest("[data-show]");
      if (s) {
        pane.dataset.show = s.dataset.show;
        return refresh();
      }
      const d = e.target.closest("[data-delete]");
      if (d && confirm("Yeh sawal delete kar dein?")) {
        try {
          await backend.questions.remove(d.dataset.delete);
          refresh();
        } catch (ex) {
          toast(`\u274C ${ex.message}`);
        }
      }
    };
    pane.onsubmit = async (e) => {
      const f = e.target.closest("[data-answer]");
      if (!f) return;
      e.preventDefault();
      try {
        await backend.questions.answer(f.dataset.answer, f.elements.namedItem("answer").value.trim());
        toast("Jawab save ho gaya \u2705");
        refresh();
      } catch (ex) {
        toast(`\u274C ${ex.message}`);
      }
    };
  }
  async function drawData(pane) {
    const key = localStorage.getItem("hnstv:ytkey") || CONFIG.youtubeApiKey || "";
    const cat = await backend.catalog.get().catch(() => null);
    pane.innerHTML = `<h2>\u{1F4E1} YouTube se data refresh</h2>
    <p class="muted small">Nayi videos, views, playlists aur paid courses ka data YouTube Data API se (browser se, koi server nahi). Ek refresh \u2248 30 units (free: 10,000/din).</p>
    <div class="card admin-panel mt-6">
      <label class="auth-field"><span>YouTube Data API key</span><div class="auth-input pw"><input type="password" data-ytkey value="${esc(key)}" placeholder="AIza\u2026  (Google Cloud \u2192 YouTube Data API v3 \u2192 Credentials)"><button type="button" class="pw-toggle" data-action="toggle-password">${icon("eye")}</button></div>
        <p class="auth-hint">Key is browser mein save rehti hai. Hamesha ke liye: <code>js/config.js \u2192 youtubeApiKey</code></p></label>
      <div class="actions mt-6"><button type="button" class="btn btn-red" data-refresh>${icon("refresh-cw")} Abhi refresh karein</button></div>
      <p class="st-note mt-6" data-progress>${cat ? `Website par abhi: ${fmtDate(cat.updated_at)} ka data (publish kiya hua)` : `Website par abhi: data/channel.js (${fmtDate(state.generatedAt)})`}</p>
      <div data-result hidden>
        <div class="stats-3 mt-6"><div><b data-r-videos>0</b><span>Videos</span></div><div><b data-r-series>0</b><span>Series</span></div><div><b data-r-courses>0</b><span>Courses</span></div></div>
        <div data-r-courses-list class="admin-users mt-6"></div>
        <div class="actions mt-6">
          <button type="button" class="btn btn-red" data-publish>${icon("send")} ${backend.mode === "firebase" ? "Website par publish karein (sab ko dikhe)" : "Is browser par lagayein"}</button>
          <button type="button" class="btn btn-navy" data-download>${icon("download")} channel.js download (data/ folder mein rakhein)</button>
        </div>
        <p class="auth-hint mt-6">${backend.mode === "firebase" ? "Publish: visitors ko foran naya data (Firebase se). Download: website ki files mein <code>data/channel.js</code> badal dein \u2014 bina Firebase wale/ offline users ke liye." : "Local mode: sab visitors ke liye naya data lagane ke liye <code>channel.js</code> download kar ke website ke <code>data/</code> folder mein rakh dein (purani file ki jagah)."}</p>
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
        result = await fetchCatalog(k, { onProgress: (t) => prog.textContent = t, previous: { posts: state.posts, channel: state.channel } });
        pane.querySelector("[data-result]").hidden = false;
        pane.querySelector("[data-r-videos]").textContent = result.catalog.videos.length;
        pane.querySelector("[data-r-series]").textContent = result.catalog.series.length;
        pane.querySelector("[data-r-courses]").textContent = result.catalog.courses.length;
        pane.querySelector("[data-r-courses-list]").innerHTML = result.catalog.courses.map((c) => `<div class="card admin-user${c.status !== "ready" ? " pending" : ""}"><span class="admin-user-avatar">${c.emoji}</span><div class="admin-user-info"><b>${esc(c.name)} \u2014 ${formatPrice(c)}</b><span>${c.count} videos \u2022 playlist ${esc(c.visibility || "?")}</span><small>${c.status === "ready" ? "\u2705 Tayyar \u2014 publish karte hi kharidne wale dekh sakenge" : c.status === "private" ? `\u26A0\uFE0F ${c.hidden_count} videos YouTube par <b>Private</b> hain \u2014 YouTube Studio \u2192 video \u2192 Visibility \u2192 <b>Unlisted</b> karein` : `\u26A0\uFE0F ${esc(c.error || "playlist khali")}`}</small></div></div>`).join("");
      } catch (ex) {
        prog.textContent = `\u274C ${ex.message}`;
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
        toast(backend.mode === "firebase" ? "\u2705 Publish ho gaya \u2014 sab visitors ko naya data" : "\u2705 Is browser par naya data lag gaya");
        prog.textContent = `\u2705 Publish: ${fmtDate((/* @__PURE__ */ new Date()).toISOString())}`;
      } catch (ex) {
        toast(`\u274C ${ex.message}`);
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
      toast("\u{1F4E5} channel.js \u2014 website ke data/ folder mein purani file ki jagah rakh dein");
    });
  }

  // js/app.js
  var booted = false;
  var cleanup = null;
  function pageFor(route) {
    const [section = "", param] = route.segments;
    const q = route.query;
    if (PROTECTED[section] && !isLoggedIn()) {
      const qs = q.toString();
      return loginPage(new URLSearchParams({ next: route.path + (qs ? `?${qs}` : "") }));
    }
    switch (section) {
      case "":
        return homePage();
      case "login":
        return loginPage(q);
      case "signup":
        return signupPage(q);
      case "forgot-password":
        return forgotPage();
      case "reset-password":
        return resetPage(q);
      case "videos":
        return videosPage(q);
      case "shorts":
        return shortsPage(q);
      case "series":
        return param ? seriesPage(param, q) : seriesListPage();
      case "watch":
        return param ? watchPage(param) : notFoundPage();
      case "live":
        return livePage();
      case "about":
        return aboutPage();
      case "search":
        return searchPage(q.get("q") || "");
      case "my-list":
        return myListPage();
      case "app":
        return appPage();
      case "posts":
        return postsPage();
      case "courses":
        return param ? coursePage(param, q) : coursesPage();
      // 💰 paid videos folder
      case "pay":
        return param ? payPage(param) : coursesPage();
      // 💳 Easypaisa payment
      case "admin":
        return adminPage(q);
      // 🛠 Admin panel
      case "code":
        return codePage();
      default:
        return notFoundPage();
    }
  }
  function render({ keepScroll = false } = {}) {
    if (cleanup) {
      try {
        cleanup();
      } catch {
      }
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
      page = notFoundPage();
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
        console.error(err);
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
    document.querySelectorAll(".search-dropdown").forEach((d) => d.hidden = true);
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
    if (year) year.textContent = (/* @__PURE__ */ new Date()).getFullYear();
  }
  function setupSearchBoxes() {
    document.querySelectorAll("[data-search]").forEach((box) => {
      const form = box.querySelector("form");
      const input = box.querySelector("input");
      const dd = box.querySelector(".search-dropdown");
      const close = () => dd.hidden = true;
      const draw = () => {
        const q = input.value.trim();
        if (!q) return close();
        const res = searchAll(q);
        const total = res.series.length + res.videos.length;
        dd.innerHTML = total === 0 ? `<p class="sd-empty">Koi result nahi mila \u2014 doosra lafz try karein.</p>` : res.series.slice(0, 3).map((s) => `<a class="sd-item" href="${href(`/series/${s.slug}`)}"><span class="sd-emoji">${s.emoji}</span><span class="sd-text"><span class="sd-title">${esc(s.name)}</span><span class="sd-sub">Series \u2022 ${s.video_ids.length} videos</span></span></a>`).join("") + res.videos.slice(0, 6).map((v) => `<a class="sd-item" href="${href(v.kind === "short" ? `/shorts?v=${v.id}` : `/watch/${v.id}`)}"><img class="sd-thumb" src="${thumb(v.id, "mq")}" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="sd-text"><span class="sd-title clamp-2" dir="auto">${esc(titleOf(v))}</span><span class="sd-sub">${v.kind === "live" ? "Live replay" : v.kind}</span></span></a>`).join("") + `<a class="sd-all" href="${href(`/search?q=${encodeURIComponent(q)}`)}">Sab ${total} results dekhein \u2192</a>`;
        dd.hidden = false;
      };
      input.addEventListener("input", debounce(draw, 120));
      input.addEventListener("focus", draw);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          close();
          input.blur();
        }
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
        if (e.target.closest("a")) {
          close();
          input.value = "";
        }
      });
      document.addEventListener("click", (e) => {
        if (!box.contains(e.target)) close();
      });
    });
  }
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
          requireLogin(`/shorts${ids[index] ? `?v=${ids[index]}` : ""}`);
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
        copyText(el.dataset.url, el.dataset.toast || void 0);
        el.classList.add("copied");
        const label = el.querySelector("span");
        const old = label ? label.textContent : "";
        if (label) label.textContent = "Copied \u2713";
        setTimeout(() => {
          el.classList.remove("copied");
          if (label) label.textContent = old;
        }, 2e3);
      } else if (action === "share") {
        if (navigator.share) navigator.share({ title: el.dataset.title, url: el.dataset.url }).catch(() => {
        });
        else copyText(el.dataset.url);
      } else if (action === "save") {
        const on = saved.toggle(el.dataset.id);
        el.outerHTML = saveButton(el.dataset.id);
        toast(on ? "Meri List mein save ho gayi \u{1F516}" : "Meri List se hata di gayi");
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
  function handleLink(e, a) {
    const url = a.getAttribute("href") || "";
    if (!url.startsWith("/") || url.startsWith("//") || a.target === "_blank" || a.hasAttribute("download")) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(url);
  }
  function setupImageFallback() {
    const next = (img2) => {
      const list = (img2.dataset.fallback || "").split("|").filter(Boolean);
      if (!list.length) return;
      img2.src = list.shift();
      if (list.length) img2.dataset.fallback = list.join("|");
      else delete img2.dataset.fallback;
    };
    document.addEventListener("error", (e) => {
      if (e.target && e.target.tagName === "IMG") next(e.target);
    }, true);
    document.addEventListener("load", (e) => {
      const t = e.target;
      if (t && t.tagName === "IMG" && t.dataset.fallback && t.naturalWidth > 0 && t.naturalWidth <= 120) next(t);
    }, true);
  }
  var DISMISS_KEY = "hnstv:install-dismissed";
  var bannerReady = false;
  function bannerDismissed() {
    try {
      return Date.now() - Number(localStorage.getItem(DISMISS_KEY) || 0) < 3 * 864e5;
    } catch {
      return false;
    }
  }
  function updateInstallBanner() {
    const el = document.getElementById("install-banner");
    if (!el) return;
    const page = currentRoute().segments[0] || "";
    const show = bannerReady && state.shell === "web" && !pwa.installed() && page !== "app" && !bannerDismissed() && (pwa.canPrompt() || device.mobile);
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
    }, 4e3);
    pwa.onChange(updateInstallBanner);
  }
  async function installApp(button) {
    if (device.android && state.apk && !(button && button.hasAttribute("data-pwa-only"))) {
      downloadApk();
      return;
    }
    if (pwa.canPrompt()) {
      const outcome = await pwa.prompt();
      if (outcome === "accepted") toast("\u2705 Shukriya! HNS TV App install ho rahi hai\u2026");
      return;
    }
    if ((currentRoute().segments[0] || "") !== "app") {
      navigate("/app");
      return;
    }
    const steps = document.querySelector(device.ios ? "[data-steps='ios']" : "[data-steps='android']");
    if (steps) steps.scrollIntoView({ behavior: "smooth", block: "center" });
    toast(device.ios ? "\u{1F447} iPhone: Share \u2192 Add to Home Screen" : "\u{1F447} Chrome menu (\u22EE) \u2192 Install app / Add to Home screen");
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
      toast("\u26A0\uFE0F Download nahi ho saka \u2014 website ko Chrome mein khol kar dobara koshish karein");
    }
  }
  function showApkSteps() {
    toast("\u{1F4E5} HNS-TV.apk download ho rahi hai\u2026");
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
      <li><b>Install</b> \u2192 <b>Open</b> \u2014 HNS TV app tayyar \u2705</li>
    </ol>
    <p class="muted small">Download na dikhe to Chrome menu \u22EE \u2192 Downloads dekhein. iPhone par APK nahi chalti \u2014 wahan Share \u2192 Add to Home Screen.</p>
    <button type="button" class="btn btn-navy" data-action="close-apk-steps">Theek hai</button>
  </div>`;
    box.hidden = false;
  }
  function fillShell() {
    if (state.images.logo) document.querySelectorAll("img[data-logo]").forEach((img2) => {
      img2.src = state.images.logo;
      img2.referrerPolicy = "no-referrer";
    });
    const fs = document.getElementById("footer-series");
    if (fs) {
      fs.innerHTML = state.series.filter((s) => s.slug !== "all-videos").slice(0, 6).map((s) => `<li><a href="${href(`/series/${s.slug}`)}">${s.emoji} ${esc(s.name)}</a></li>`).join("");
    }
    const fc = document.getElementById("footer-count");
    if (fc) fc.textContent = state.videos.length;
    updateSavedBadge();
  }
  async function boot(cfg) {
    if (booted || !document.getElementById("app")) return;
    booted = true;
    cfg = cfg || {
      data: window.HNSTV_DATA || {},
      apk: "app/HNS-TV.apk",
      // Android app (website ke saath wali file)
      icons: { icon192: "icons/icon-192.png", icon512: "icons/icon-512.png", apple: "icons/apple-touch-icon.png" }
    };
    initData(cfg);
    document.body.classList.toggle("shell-android", state.shell === "android");
    document.body.classList.toggle("is-app", pwa.installed());
    document.body.classList.toggle("has-source", !!(state.source && state.source.files && state.source.files.length));
    configureRouter("hash", () => render());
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
    let firstRender = false;
    const doFirstRender = () => {
      if (firstRender) return;
      firstRender = true;
      updateAuthUI();
      window.addEventListener("hashchange", () => render());
      render();
    };
    const authTimeout = setTimeout(doFirstRender, 2500);
    startBackend().then(() => initAuth()).catch(() => {
    }).finally(async () => {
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
      }
    });
    refreshLatest().then(({ added }) => {
      if (!added.length) return;
      toast(`\u{1F389} ${added.length} nayi video${added.length > 1 ? "s" : ""} HNS TV par aayi hai!`);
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
    }
  }
  if (!window.HNSTV && document.getElementById("app")) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
    else boot();
  }
})();
