/* =============================================================================
   config.js — ⚙️ HNS TV website ki SAARI settings ek jagah
   -----------------------------------------------------------------------------
   Yeh ek file badal kar website apni marzi ki banayein. Baqi code chhedne ki zaroorat nahi.
   ============================================================================= */
export const CONFIG = {
  /* ---- YouTube channel ---- */
  channel: {
    id: "UCzaQc45tPhPzy0Wp61-r5WQ",
    handle: "@HNStvIslamic",
    name: "HNS TV",
  },

  /* ---- 💳 Easypaisa (paid courses ki fees) ---- */
  payment: {
    method: "Easypaisa",
    number: "03442572441",          // Easypaisa mobile account
    title: "HNS TV",                // account ka naam (jaisa Easypaisa app mein likha aata hai)
    whatsapp: "923442572441",       // screenshot bhejne ke liye WhatsApp (country code ke saath)
    currency: "Rs",
    androidPackage: "pk.com.telenor.phoenix",
    iosAppId: "1227725092",
  },

  /* ---- 💰 Paid courses (Unlisted playlists) — qeemat Rs ----
     ⚠ Playlist aur uski VIDEOS "Unlisted" hon (Private nahi) — Private video koi nahi dekh sakta. */
  paidCourses: [
    { id: "PLNVPh5w2yRf0", slug: "huroof-e-sawamit-advance", name: "Huroof e Sawamit — Advance Course", urdu: "حروفِ صوامت ایڈوانس کورس", emoji: "🔠", price: 2250 },
    { id: "PLaxrr4sbQqxkt5MwnaXhmC3XtAxwb7KId", slug: "huroof-e-sawamit-basic", name: "Huroof-e-Sawamit — Basic Course", urdu: "حروفِ صوامت بنیادی کورس", emoji: "🔤", price: 2250 },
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
    tagline: "اسلام اور علم کی روشنی میں آپ کا چینل",
    motto: "علم روشنی ہے، اور روشنی ہر دل تک پہنچنی چاہیے",
    about: "ہمارا مقصد ہے علمِ دین اور دنیاوی علم کو آسان اور سمجھنے کے قابل انداز میں آپ تک پہنچانا۔ ہمارا ماننا ہے کہ علم روشنی ہے، اور روشنی ہر دل تک پہنچنی چاہیے۔ سبسکرائب کریں اور اسلامی و علمی سفر میں ہمارے ساتھ شامل ہوں۔",
    mission: [
      { icon: "📖", urdu: "اسلامی تعلیمات", roman: "Islami Taleemat" },
      { icon: "🕌", urdu: "عبادات کی وضاحت", roman: "Ibadaat ki Wazahat" },
      { icon: "🧠", urdu: "علمی مضامین، تاریخ اور معلوماتی موضوعات", roman: "Ilmi Mazameen & Tareekh" },
      { icon: "🌟", urdu: "اخلاقی تربیت اور روحانی رہنمائی", roman: "Akhlaqi Tarbiyat & Roohani Rehnumai" },
    ],
    scholars: [
      { name: "Mufti Muhammad Arif Naqshbandi Shazli", role: "Bayanat, Hizbul Bahr, Tasawwuf & Wazaif", search: "Arif Naqshbandi" },
      { name: "Mufti Muhammad Ali Checha", role: "Amal-e-Hubb, Mazmoon Naveesi & Podcast", search: "Ali Checha" },
      { name: "Syed Noor Zaman Naqshbandi Shazli", role: "Islahi wa Roohani Bayanat", search: "Noor Zaman" },
      { name: "Allama Syed Shah Zaman Hashmi", role: "Roohani Ijtima", search: "Shah Zaman" },
      { name: "Syed Ibrahim Hashmi Naqshbandi Shazli", role: "Muraqba & Ism-e-Zat", search: "Ibrahim Hashmi" },
    ],
    features: [
      "Islamic Videos, Bayanat & Shorts — Bilkul FREE",
      "Hizbul Bahr, Kashf, Istikhara jaisi Mukammal Series",
      "Mufti Muhammad Arif Naqshbandi Shazli ke Bayanat",
      "Tasawwuf, Zikr, Wazaif aur Roohani Rehnumai",
      "Live Q&A — Aap ke Sawalat, Hamare Jawabat",
      "Students ke liye Urdu Mazmoon Naveesi Lectures",
      "24/7 Available — Har Ghar, Har Mobile par",
    ],
  },

  /* ---- Mauzuaat (topics) — title mein yeh alfaaz hon to video us topic mein ---- */
  topics: [
    { slug: "hizbul-bahr", name: "Hizbul Bahr", urdu: "حزب البحر", emoji: "🌊", pattern: "hizb|حزب" },
    { slug: "kashf", name: "Kashf & Muraqba", urdu: "کشف", emoji: "👁️", pattern: "kashf|کشف|mukashfa|muraqba|istidraj|باطنی|levels" },
    { slug: "zikr", name: "Zikr & Azkar", urdu: "ذکر", emoji: "📿", pattern: "azkar|zikr|zikar|ذکر|latifa|lataif" },
    { slug: "tasawwuf", name: "Tasawwuf", urdu: "تصوف", emoji: "🕊️", pattern: "tasawwuf|sheikh|shaikh|baiyat|nisbat|tajalli|tadalli|wilayat|ijazat|تصور|sufism|mentor|karamat|کرامت|معجزہ" },
    { slug: "wazaif", name: "Wazaif & Amliyat", urdu: "وظائف", emoji: "🤲", pattern: "wazifa|wazaif|\\bamal|amliyat|\\bnaqsh\\b|mujarrab|مجربات|وظیفہ|عمل|rizq|رزق|\\bdua\\b|jado|hubb?\\b" },
    { slug: "istikhara", name: "Istikhara", urdu: "استخارہ", emoji: "🧭", pattern: "istikhara|استخارہ" },
    { slug: "ramadan", name: "Ramadan", urdu: "رمضان", emoji: "🌙", pattern: "ramadan|ramzan|ramdan|roza|sehri|taraweeh|tarawe|i'?tikaf|laylat|\\bqadr\\b|zakat|fasting|رمضان|شبِ قدر|jumm?ah|tawbah|توبہ" },
    { slug: "eid", name: "Eid & Qurbani", urdu: "عید", emoji: "🐐", pattern: "\\beid|qurbani|adha|bakra|maweshi|قربانی|ذوالحجہ" },
    { slug: "naat", name: "Naat, Makkah & Madina", urdu: "نعت", emoji: "🕋", pattern: "naat|madina|makkah|kaaba|qaba|nabawi|durood|salawat|nabi|aqa\\b|ehraam|umrah|کعبہ|حبیب|درود" },
    { slug: "taleem", name: "Taleem & Mazmoon", urdu: "تعلیم", emoji: "📚", pattern: "mazmoon|مضمون|insha|essay|writing|لکھائی|الفاظ|huroof|maths|multiplication|skills" },
    { slug: "ijtima", name: "Ijtima & Mehfil", urdu: "اجتماع", emoji: "🕌", pattern: "ijtima|mehfil|gathering|اجتماع" },
    { slug: "islah", name: "Islahi Bayanat", urdu: "اصلاحی بیان", emoji: "💡", pattern: "duniya|dunya|ana parasti|hudood|fasad|فساد|shak|sunnat|shariat|sahaba|aakhirat|reminder|ita'?at|اطاعت|صحبت|mohabbat|world|depression|ڈپریشن|scholars|kalima|shaban|shab|شعبان" },
  ],

  /* ---- Series (playlists) ke khoobsurat naam — baqi playlists khud aa jati hain ---- */
  seriesMeta: {
    PLaxrr4sbQqxl6HXJZJzjE0j8S60_Qjydz: { slug: "hizbul-bahr", name: "Hizbul Bahr — Mukammal Silsila", urdu: "حزب البحر", emoji: "🌊" },
    PLfZoSXHbV54k: { slug: "sultan-ul-azkar", name: "Sultan ul Azkar", urdu: "سلطان الاذکار", emoji: "📿" },
    PLYi3BSNkwL1w: { slug: "salana-ijtima-2026", name: "Salana Ijtima 2026", urdu: "سالانہ اجتماع", emoji: "🕌" },
    "PLEsrpjGWt-V0": { slug: "kashf-series", name: "Kashf Series", urdu: "کشف کی حقیقت", emoji: "👁️" },
    PLaxrr4sbQqxnwjWGc_v4ydyCliA9Xo66B: { slug: "ramadan-special-2026", name: "Ramadan Special Series", urdu: "رمضان المبارک", emoji: "🌙" },
    PLaxrr4sbQqxngsUt7QdILrfgEprx59Q7J: { slug: "istikhara-guide", name: "Istikhara Guide", urdu: "استخارہ", emoji: "🧭" },
    PLaxrr4sbQqxmTglWr7vUIp5IajfyVYr6B: { slug: "amal-e-hubb", name: "Amal-e-Hubb Complete Course", urdu: "عملِ حب", emoji: "💞" },
    PLaxrr4sbQqxmjexMpSnxBobuWrJloLDyz: { slug: "mazmoon-naveesi", name: "Mazmoon Naveesi (Urdu)", urdu: "مضمون نویسی", emoji: "✍️" },
    PLaxrr4sbQqxmmHPM1RazsYKIyzOWtmKFW: { slug: "mah-e-shaban", name: "Mah-e-Shaban", urdu: "ماہِ شعبان", emoji: "✨" },
    PLMh3J3QAaLY0: { slug: "amliyat-series", name: "Amliyat Series — Ilm-e-Amliyat & Abjad", urdu: "علمِ عملیات", emoji: "🔢" },
    "PLC-e1qNkhwrk": { slug: "alif-harfi-alif-noori", name: "Alif Harfi, Alif Noori — Tehqeeqi Jaiza", urdu: "الف حرفی، الف نوری", emoji: "✒️" },
    PLCrnbPMdNzZ4: { slug: "all-videos", name: "HNS TV — All Videos", urdu: "تمام ویڈیوز", emoji: "📺" },
  },
};
