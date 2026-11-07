// npm run videos:sync
//
// Finds every Instagram post/reel link in content/videos.ts, downloads the ones not synced yet
// with yt-dlp, uploads them to Cloudinary, and records the hosted URLs in
// content/video-manifest.json (commit that file). The site then plays them as normal videos.
//
// Needs: yt-dlp on PATH (`python3 -m pip install -U yt-dlp`) and in .env.local:
//   CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
// Optional: YTDLP_COOKIES_BROWSER=chrome  (if Instagram starts asking for a login)
// Flags: --force re-uploads everything.
//
// ponytail: runs locally, not on Vercel — Instagram blocks most datacenter IPs, so a
// build-time download would fail. Commit the manifest after syncing.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const SOURCE = join(root, "content/videos.ts");
const MANIFEST = join(root, "content/video-manifest.json");
const FOLDER = "karunaada-cafe/instagram";
const force = process.argv.includes("--force");

const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key, CLOUDINARY_API_SECRET: secret } = process.env;
if (!cloud || !key || !secret) {
  console.error("Missing CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET in .env.local");
  process.exit(1);
}

/** Shortcode from an Instagram post/reel URL, e.g. https://www.instagram.com/p/DeQ5NExTLNN/ → DeQ5NExTLNN */
const shortcode = (url) => url.match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reel|reels|tv)\/([\w-]+)/)?.[1] ?? null;

// Only real links (skip commented-out example lines)
const source = readFileSync(SOURCE, "utf8")
  .split("\n")
  .filter((line) => !/^\s*(\/\/|\/\*|\*)/.test(line))
  .join("\n");
const links = [...new Set(source.match(/https:\/\/(?:www\.)?instagram\.com\/[^\s"'`]+/g) ?? [])].filter(shortcode);

const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
const todo = links.filter((l) => force || !manifest[shortcode(l)]);
console.log(`${links.length} Instagram links in content/videos.ts, ${todo.length} to sync.`);

async function upload(file, publicId) {
  const timestamp = Math.floor(Date.now() / 1000);
  const params = { folder: FOLDER, overwrite: "true", public_id: publicId, timestamp: String(timestamp) };
  const toSign = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join("&");
  const signature = createHash("sha1").update(toSign + secret).digest("hex");

  const form = new FormData();
  for (const [k, v] of Object.entries(params)) form.append(k, v);
  form.append("api_key", key);
  form.append("signature", signature);
  form.append("file", new Blob([readFileSync(file)]), `${publicId}.mp4`);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/video/upload`, { method: "POST", body: form });
  const body = await res.json();
  if (!res.ok) throw new Error(body?.error?.message ?? `HTTP ${res.status}`);
  return body.public_id; // includes the folder
}

let failed = 0;
for (const link of todo) {
  const id = shortcode(link);
  const dir = mkdtempSync(join(tmpdir(), "kc-video-"));
  try {
    process.stdout.write(`• ${id}: downloading… `);
    const cookies = process.env.YTDLP_COOKIES_BROWSER ? ["--cookies-from-browser", process.env.YTDLP_COOKIES_BROWSER] : [];
    // "b" = best single file that already has video + audio (no ffmpeg merge needed)
    execFileSync("yt-dlp", [...cookies, "-f", "b[ext=mp4]/b", "--no-playlist", "--quiet", "-o", join(dir, `${id}.%(ext)s`), link], {
      stdio: ["ignore", "ignore", "inherit"],
    });
    const file = join(dir, readdirSync(dir)[0]);

    process.stdout.write("uploading… ");
    const publicId = await upload(file, id);
    const base = `https://res.cloudinary.com/${cloud}/video/upload`;
    manifest[id] = {
      instagram: link,
      // q_auto + 720px wide keeps mobile data use low; Cloudinary transcodes on first request
      src: `${base}/q_auto,w_720/${publicId}.mp4`,
      poster: `${base}/so_1,q_auto,w_720/${publicId}.jpg`,
      syncedAt: new Date().toISOString(),
    };
    writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
    console.log("done");
  } catch (e) {
    failed++;
    console.log(`failed: ${e.message.split("\n")[0]}`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

if (!existsSync(MANIFEST)) writeFileSync(MANIFEST, "{}\n");
console.log(failed ? `${failed} failed. Fix and run again; synced ones are skipped.` : "All Instagram videos synced. Commit content/video-manifest.json.");
process.exit(failed ? 1 : 0);
