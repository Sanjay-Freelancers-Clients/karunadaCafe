import manifest from "./video-manifest.json";

/**
 * Every video on the site lives in this file. Change a link here and the pages update.
 *
 * Each video is either:
 *   - `instagram`: an Instagram post or reel link. Run `npm run videos:sync` once after adding it:
 *     it downloads the video, uploads it to Cloudinary and the site plays it as a normal video.
 *     Until it's synced, the site shows the official Instagram embed instead.
 *   - `src`: a file in /public (e.g. "/reels/chai.mp4") or a direct .mp4 link.
 * Portrait 9:16 clips look best.
 */
export type VideoEntry = { title: string; instagram?: string; src?: string; poster?: string };

/** What the video player needs. */
export type Reel = { title: string; src: string; poster?: string; instagramUrl?: string };

/** Home page hero video (top right of the first screen). */
export const heroVideo: VideoEntry = { title: "Inside a Karunaada Cafe outlet", src: "/hero-cafe.mp4" };

/** Reels: a strip on the home page, and on /gallery. */
export const reels: VideoEntry[] = [
  { title: "Inside a Karunaada Cafe outlet", src: "/hero-cafe.mp4" },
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
const synced = manifest as Record<string, { src: string; poster: string }>;

/** Playable video for an entry, or null if it's an Instagram link that hasn't been synced yet. */
export function resolveVideo(v: VideoEntry): Reel | null {
  const hosted = v.instagram ? synced[shortcode(v.instagram) ?? ""] : undefined;
  const src = v.src ?? hosted?.src;
  if (!src) return null;
  return { title: v.title, src, poster: v.poster ?? hosted?.poster, instagramUrl: v.instagram };
}

/** https://www.instagram.com/p/ID/?x → https://www.instagram.com/p/ID/embed */
export function instagramEmbedUrl(url: string) {
  const m = url.match(/instagram\.com\/(?:[\w.]+\/)?(p|reel|reels|tv)\/([\w-]+)/);
  return m ? `https://www.instagram.com/${m[1] === "reels" ? "reel" : m[1]}/${m[2]}/embed` : null;
}
