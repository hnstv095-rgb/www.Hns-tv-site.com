# ☁️ Firebase setup (free) — asli accounts, payments, sawal/jawab, admin — sab devices par

Bina Firebase ke website **local mode** mein chalti hai (accounts sirf usi device par — sirf aazmane ke liye).
Asli system ke liye 10 minute ka yeh setup:

1. <https://console.firebase.google.com> → **Add project** (naam: hnstv) → Analytics off kar sakte hain → Create.
2. Project mein **</> Web** app add karein (naam: HNS TV Website) → **firebaseConfig** copy karein.
3. Left menu **Build → Authentication → Get started → Sign-in method → Email/Password → Enable**.
4. **Build → Firestore Database → Create database → Production mode** → region (asia-south1 / Mumbai) → Enable.
5. Firestore → **Rules** tab → is folder ki `firestore.rules` ka poora text paste karein → `isAdmin()` mein **apna admin email** likhein → **Publish**.
6. `js/config.js` mein:
   ```js
   adminEmails: ["aap-ka-email@gmail.com"],
   firebase: { apiKey: "AIza…", authDomain: "hnstv.firebaseapp.com", projectId: "hnstv", storageBucket: "hnstv.appspot.com", messagingSenderId: "…", appId: "1:…" },
   ```
7. Website par apne admin email se **Sign Up** karein → `#/admin` khul jayega.
8. Authentication → **Settings → Authorized domains** mein apni website ka domain add karein (GitHub Pages / apna domain).

Ab: users kisi bhi device se account banayein, sawal poochein, payment request bhejein — aap admin panel se
manzoor karein → course khul jata hai. "Forgot password" ka email Firebase khud bhejta hai.

Free (Spark) plan: 50,000 reads/din, 20,000 writes/din — chhoti/medium website ke liye kaafi.
