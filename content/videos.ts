import manifest from "./video-manifest.json";

/**
 * Every video on the site lives in this file. Change a link here and the pages update.
 *
 * Each video is either:
 *   - `instagram`: an Instagram post or reel link. Run `npm run videos:sync` once after adding it:
 *     it downloads the video, uploads it to Cloudinary and the site plays it as a normal video.
 *     Until it's synced, the site shows the official Instagram embed instead.
 *   - `file`: a video on your computer. Put it in the videos/ folder (git-ignored), add
 *     `file: "videos/name.mp4"` here and run `npm run videos:sync` to upload it to Cloudinary.
 *   - `src`: a file in /public (e.g. "/reels/chai.mp4") or a direct .mp4 link.
 * Portrait 9:16 clips look best.
 */
export type VideoEntry = { title: string; instagram?: string; file?: string; src?: string; poster?: string };

/** What the video player needs. `loop` is a short silent preview, only for the hero. */
export type Reel = { title: string; src: string; poster?: string; loop?: string; instagramUrl?: string };

/** Home page hero video (top right of the first screen). */
export const heroVideo: VideoEntry = { title: "About the Karunaada Cafe franchise", file: "videos/hero-img-9395.mp4" };

/** Reels: a strip on the home page, and on /gallery. */
export const reels: VideoEntry[] = [
  // Titles are shown on each video; edit freely.
  { title: "Your franchise questions, answered", file: "videos/karunaada-cafe-v3.mp4" },
  { title: "Who can start a Karunaada Cafe", file: "videos/karunaada-cafe-v1.mp4" },
  { title: "The franchise, explained", file: "videos/img-9396.mp4" },
  { title: "Thinking of starting a cafe?", file: "videos/img-5555.mp4" },
  // { title: "Morning chai rush", instagram: "https://www.instagram.com/reel/…/" },
];

/** Customer review videos: "What our customers say" on the home page, and on /gallery. */
export const customerReviews: VideoEntry[] = [
  { title: "Customer review", instagram: "https://www.instagram.com/p/DenQdYxTudi/" },
  { title: "Customer review, Hassan", instagram: "https://www.instagram.com/p/DeQ5NExTLNN/" },
  { title: "Customer review", instagram: "https://www.instagram.com/p/DeGFEHHzD6j/" },
  { title: "Customer review", instagram: "https://www.instagram.com/p/DdgYhjvzeLm/" },
  { title: "Customer review", instagram: "https://www.instagram.com/p/DdVklh-TZml/" },
  { title: "Customer review", instagram: "https://www.instagram.com/p/DcVtc_ezIk4/" },
  { title: "Customer review", instagram: "https://www.instagram.com/p/DaSnZFqzDGm/" },
];

// ── Plumbing below; no need to edit ────────────────────────────────────────

const shortcode = (url: string) => url.match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reel|reels|tv)\/([\w-]+)/)?.[1];
const fileName = (path: string) => path.split("/").pop()!.replace(/\.[^.]+$/, "");
const synced = manifest as Record<string, { src: string }>;

/** Smaller, browser-appropriate versions of a Cloudinary upload, made by Cloudinary on request.
 *  Other URLs (files in /public, other hosts) are used as they are. */
function delivery(src: string, posterWidth: number) {
  const m = src.match(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload)\/[^/]+\/(.+)\.\w+$/);
  if (!m) return { src };
  const [, base, id] = m;
  return {
    src: `${base}/f_auto:video,q_auto:eco,w_540/${id}`,
    poster: `${base}/so_1,f_auto:image,q_auto,w_${posterWidth}/${id}`,
    loop: `${base}/so_0,du_6,ac_none,f_auto:video,q_auto:eco,w_480/${id}`,
  };
}

/** Playable video for an entry, or null if it's an Instagram link that hasn't been synced yet. */
export function resolveVideo(v: VideoEntry, posterWidth = 480): Reel | null {
  // Keys match scripts/sync-videos.mjs: Instagram shortcode, or "file:<name without extension>"
  const key = v.instagram ? shortcode(v.instagram) : v.file ? `file:${fileName(v.file)}` : undefined;
  const src = v.src ?? (key ? synced[key]?.src : undefined);
  if (!src) return null;
  const d = delivery(src, posterWidth);
  return { title: v.title, src: d.src, poster: v.poster ?? d.poster, loop: d.loop, instagramUrl: v.instagram };
}

/** https://www.instagram.com/p/ID/?x → https://www.instagram.com/p/ID/embed */
export function instagramEmbedUrl(url: string) {
  const m = url.match(/instagram\.com\/(?:[\w.]+\/)?(p|reel|reels|tv)\/([\w-]+)/);
  return m ? `https://www.instagram.com/${m[1] === "reels" ? "reel" : m[1]}/${m[2]}/embed` : null;
}
