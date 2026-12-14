/**
 * Preview wrapper — sirf is preview/build ke liye.
 *
 * Asli website `hnstv-web/` folder mein hai: pure HTML + CSS + JavaScript
 * (index.html, css/, js/, data/). Yeh file bas us folder ko ek single
 * index.html mein pack karke dikhati hai. Website ko is file ki zaroorat nahi.
 */
import { useEffect } from "react";
import "../hnstv-web/css/style.css";
// @ts-ignore — plain JavaScript module (no types)
import { boot } from "../hnstv-web/js/app.js";
import channelData from "../hnstv-web/data/channel.json";
import shell from "../hnstv-web/index.html?raw";
import logoSvg from "../hnstv-web/images/logo.svg?url";

/* Tasveerein, icons aur APK — build mein embed hoti hain */
const assetUrls = import.meta.glob(
  ["../hnstv-web/images/*.{png,jpg}", "../hnstv-web/icons/*.png", "../hnstv-web/app/*.apk"],
  { query: "?url", import: "default", eager: true },
) as Record<string, string>;

/* Source Code page ke liye: hnstv-web ki saari text files (data/ neeche khud banti hai) */
const sourceText = import.meta.glob(
  ["../hnstv-web/**/*.{html,css,js,md,svg,rules,webmanifest}", "!../hnstv-web/data/**"],
  { query: "?raw", import: "default", eager: true },
) as Record<string, string>;

const toPath = (key: string) => (key.startsWith("../") ? key.slice(3) : key);
const asset = (name: string) => assetUrls[`../hnstv-web/${name}`] ?? "";

const publicData = channelData as unknown as Record<string, unknown>;
const channel = (publicData.channel ?? {}) as { avatar?: string; banner?: string };

function sourceFiles() {
  const files = Object.entries(sourceText).map(([key, content]) => ({ path: toPath(key), content }));
  files.push({ path: "hnstv-web/data/channel.json", content: JSON.stringify(publicData, null, 1) });
  files.push({ path: "hnstv-web/data/channel.js", content: `window.HNSTV_DATA = ${JSON.stringify(publicData)};\n` });
  const binaries = Object.entries(assetUrls).map(([key, url]) => ({ path: toPath(key), url }));
  return { files, binaries };
}

const logo = channel.avatar || logoSvg;
const hero = asset("images/hero.jpg");

// hnstv-web/index.html ka <body> — scripts hata kar
const body = (shell.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? "")
  .replace(/<script[\s\S]*?<\/script>/gi, "")
  .replace(/src="icons\/icon-192\.png"/g, `src="${logo}"`);

export default function App() {
  useEffect(() => {
    boot({
      shell: "web",
      apk: asset("app/HNS-TV.apk"),
      data: publicData,
      owned: [],
      source: sourceFiles(),
      icons: {
        icon192: asset("icons/icon-192.png"),
        icon512: asset("icons/icon-512.png"),
        apple: asset("icons/apple-touch-icon.png"),
      },
      images: { logo, banner: channel.banner || hero, hero },
    });
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: body }} />;
}
