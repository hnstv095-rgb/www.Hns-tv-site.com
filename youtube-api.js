/* =============================================================================
   youtube-api.js — 📡 YouTube Data API v3 se channel ka data (browser se, bina server)
   -----------------------------------------------------------------------------
   Admin panel → "Data refresh" is file se chalta hai. Chahiye: YouTube Data API key
   (config.js → youtubeApiKey ya admin panel mein likhein). Ek poora refresh ≈ 30 quota units
   (free limit 10,000/din). Nateeja wahi shape jo data/channel.js mein hai.
   ============================================================================= */
import { CONFIG, cleanTitle, topicsOf } from "./core.js";

const API = "https://www.googleapis.com/youtube/v3";

async function yt(key, endpoint, params) {
  const url = new URL(`${API}/${endpoint}`);
  url.search = new URLSearchParams({ ...params, key }).toString();
  const res = await fetch(url);
  const j = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = (j.error && j.error.message) || `HTTP ${res.status}`;
    throw new Error(/API key not valid|keyInvalid/i.test(msg) ? "YouTube API key ghalat hai" : /quota/i.test(msg) ? "Aaj ka YouTube API quota khatam — kal dobara" : /not been used|disabled/i.test(msg) ? "Google Cloud mein 'YouTube Data API v3' enable karein" : msg);
  }
  return j;
}

async function allPages(key, endpoint, params, max = 20) {
  const items = [];
  let pageToken;
  for (let i = 0; i < max; i++) {
    const j = await yt(key, endpoint, { ...params, maxResults: 50, ...(pageToken ? { pageToken } : {}) });
    items.push(...(j.items || []));
    pageToken = j.nextPageToken;
    if (!pageToken) break;
  }
  return items;
}

const chunk = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));
const num = (v) => Number(v || 0);

/** PT1H2M3S → "1:02:03" aur seconds */
export function isoDuration(iso) {
  const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(iso || "");
  if (!m) return { text: "", sec: 0 };
  const h = num(m[1]), mi = num(m[2]), s = num(m[3]);
  const sec = h * 3600 + mi * 60 + s;
  const text = h ? `${h}:${String(mi).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${mi}:${String(s).padStart(2, "0")}`;
  return { text, sec };
}

const compact = (n) => {
  n = num(n);
  if (n >= 1e6) return `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
  return String(n);
};

/** videos.list → website ki video shape */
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
    ...(v.status && v.status.embeddable === false ? { embed: false } : {}),
    ...(v.status && v.status.privacyStatus && v.status.privacyStatus !== "public" ? { privacy: v.status.privacyStatus } : {}),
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

/** Ek playlist ki video IDs (tarteeb ke saath) + private/deleted count */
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

/**
 * Poora catalog banayein (channel, videos, series, courses).
 * onProgress(text) — admin panel mein dikhane ke liye.
 * Wapas: { catalog (public — paid videos ke baghair), courseVideos: { slug: [videos] } (private) }
 */
export async function fetchCatalog(key, { onProgress = () => {}, previous = {} } = {}) {
  if (!key) throw new Error("YouTube API key likhein (config.js → youtubeApiKey)");
  const channelId = CONFIG.channel.id;
  onProgress("Channel ki maloomat…");
  const ch = await yt(key, "channels", { part: "snippet,statistics,contentDetails,brandingSettings", id: channelId });
  const c = ch.items && ch.items[0];
  if (!c) throw new Error("Channel nahi mila — config.js mein channel.id check karein");
  const uploads = c.contentDetails.relatedPlaylists.uploads;

  onProgress("Videos ki list…");
  const upl = await allPages(key, "playlistItems", { part: "snippet", playlistId: uploads }, 40);
  const uploadIds = [...new Set(upl.map((i) => i.snippet.resourceId.videoId))];
  onProgress(`${uploadIds.length} videos ki tafseel…`);
  const videos = (await videoDetails(key, uploadIds)).filter((v) => !v.privacy);

  onProgress("Playlists (series)…");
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
      emoji: meta.emoji || "📺",
      title: p.snippet.title,
      description: (p.snippet.description || "").trim(),
      thumb: ((p.snippet.thumbnails || {}).high || (p.snippet.thumbnails || {}).default || {}).url || "",
      video_ids,
    });
  }
  const order = Object.keys(CONFIG.seriesMeta);
  series.sort((a, b) => (order.indexOf(a.id) === -1 ? 999 : order.indexOf(a.id)) - (order.indexOf(b.id) === -1 ? 999 : order.indexOf(b.id)));

  onProgress("Paid courses…");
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
        id: pc.id, slug: pc.slug, name: pc.name, urdu: pc.urdu, emoji: pc.emoji, price: pc.price, currency: CONFIG.payment.currency,
        title: pl ? pl.snippet.title : pc.name, description: pl ? (pl.snippet.description || "").trim() : "",
        visibility: pl && pl.status ? pl.status.privacyStatus : "", hidden_count: hidden,
        status: playable.length ? "ready" : hidden ? "private" : "empty",
        count: playable.length || hidden, titles: playable.map((v) => v.clean), durations: playable.map((v) => v.duration),
      });
    } catch (e) {
      courses.push({ id: pc.id, slug: pc.slug, name: pc.name, urdu: pc.urdu, emoji: pc.emoji, price: pc.price, currency: CONFIG.payment.currency, status: "error", error: e.message, count: 0, titles: [], durations: [] });
    }
  }
  const paidVideoIds = new Set(Object.values(courseVideos).flat().map((v) => v.id));

  const banner = c.brandingSettings && c.brandingSettings.image && c.brandingSettings.image.bannerExternalUrl;
  const catalog = {
    generated_at: new Date().toISOString(),
    channel: {
      id: channelId, handle: CONFIG.channel.handle, name: CONFIG.channel.name, url: `https://www.youtube.com/${CONFIG.channel.handle}`,
      title: c.snippet.title, description: c.snippet.description,
      avatar: ((c.snippet.thumbnails || {}).high || (c.snippet.thumbnails || {}).default || {}).url || "",
      banner: banner ? `${banner}=w1707-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj` : (previous.channel || {}).banner || "",
      subscribers: compact(c.statistics.subscriberCount), views: num(c.statistics.viewCount).toLocaleString("en-US"),
      joined: new Date(c.snippet.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
      country: c.snippet.country || "", videos_count: num(c.statistics.videoCount),
    },
    topics: CONFIG.topics.map(({ slug, name, urdu, emoji }) => ({ slug, name, urdu, emoji })),
    series,
    videos: videos.filter((v) => !paidVideoIds.has(v.id)).sort((a, b) => String(b.date).localeCompare(String(a.date))),
    posts: previous.posts || [],   // community posts API mein nahi hoti — purani rehti hain
    courses,
    payment: { ...CONFIG.payment },
  };
  onProgress(`✅ ${catalog.videos.length} videos, ${series.length} series, ${courses.length} courses`);
  return { catalog, courseVideos };
}

/** data/channel.js ka text (website is file se shuru hoti hai) */
export const channelJsText = (catalog) => `/* HNS TV — channel data (Admin → Data refresh se bana) ${catalog.generated_at} */\nwindow.HNSTV_DATA = ${JSON.stringify(catalog)};\n`;
