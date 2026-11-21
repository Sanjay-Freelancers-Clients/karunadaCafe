// npm run videos:sync
//
// Uploads every video listed in content/videos.ts to Cloudinary and records the hosted URLs in
// content/video-manifest.json (commit that file). The site then plays them as normal videos.
//   - `instagram: "https://www.instagram.com/p/…/"` → downloaded with yt-dlp, then uploaded
//   - `file: "videos/clip.mp4"`                     → a local file (videos/ is git-ignored), uploaded
// Files over 95 MB are re-encoded to 720p first with macOS's built-in avconvert, because
// Cloudinary's free plan rejects videos over 100 MB. Already-synced videos are skipped.
//
// Needs in .env.local: CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
// Instagram links also need yt-dlp on PATH (`python3 -m pip install -U yt-dlp`).
// Optional: YTDLP_COOKIES_BROWSER=chrome  (if Instagram starts asking for a login)
// Flags: --force re-uploads everything.
//
// ponytail: runs locally, not on Vercel — Instagram blocks most datacenter IPs and the source
// files aren't in git. Commit the manifest after syncing.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, extname, join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const SOURCE = join(root, "content/videos.ts");
const MANIFEST = join(root, "content/video-manifest.json");
const MAX_BYTES = 95 * 1024 * 1024;
const force = process.argv.includes("--force");

const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key, CLOUDINARY_API_SECRET: secret } = process.env;
if (!cloud || !key || !secret) {
  console.error("Missing CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET in .env.local");
  process.exit(1);
}

/** Shortcode from an Instagram post/reel URL, e.g. https://www.instagram.com/p/DeQ5NExTLNN/ → DeQ5NExTLNN */
const shortcode = (url) => url.match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reel|reels|tv)\/([\w-]+)/)?.[1] ?? null;

// Only real entries (skip commented-out example lines)
const source = readFileSync(SOURCE, "utf8")
  .split("\n")
  .filter((line) => !/^\s*(\/\/|\/\*|\*)/.test(line))
  .join("\n");

// Manifest keys must match resolveVideo() in content/videos.ts
const jobs = [
  ...[...new Set(source.match(/https:\/\/(?:www\.)?instagram\.com\/[^\s"'`]+/g) ?? [])]
    .filter(shortcode)
    .map((url) => ({ key: shortcode(url), label: shortcode(url), instagram: url, folder: "karunaada-cafe/instagram" })),
  ...[...new Set([...source.matchAll(/\bfile:\s*"([^"]+)"/g)].map((m) => m[1]))].map((file) => {
    const name = basename(file, extname(file));
    return { key: `file:${name}`, label: file, file: join(root, file), name, folder: "karunaada-cafe/videos" };
  }),
];

const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
const todo = jobs.filter((j) => force || !manifest[j.key]);
console.log(`${jobs.length} videos in content/videos.ts, ${todo.length} to sync.`);

async function upload(file, publicId, folder) {
  const timestamp = Math.floor(Date.now() / 1000);
  const params = { folder, overwrite: "true", public_id: publicId, timestamp: String(timestamp) };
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
for (const job of todo) {
  const dir = mkdtempSync(join(tmpdir(), "kc-video-"));
  try {
    process.stdout.write(`• ${job.label}: `);
    let file = job.file;
    if (job.instagram) {
      process.stdout.write("downloading… ");
      const cookies = process.env.YTDLP_COOKIES_BROWSER ? ["--cookies-from-browser", process.env.YTDLP_COOKIES_BROWSER] : [];
      // "b" = best single file that already has video + audio (no ffmpeg merge needed)
      execFileSync("yt-dlp", [...cookies, "-f", "b[ext=mp4]/b", "--no-playlist", "--quiet", "-o", join(dir, `${job.key}.%(ext)s`), job.instagram], {
        stdio: ["ignore", "ignore", "inherit"],
      });
      file = join(dir, readdirSync(dir)[0]);
    } else if (!existsSync(file)) {
      throw new Error(`file not found: ${job.label} (put it in the videos/ folder)`);
    }

    if (statSync(file).size > MAX_BYTES) {
      process.stdout.write("compressing to 720p… ");
      const out = join(dir, "compressed.mp4");
      execFileSync("avconvert", ["-s", file, "-p", "Preset1280x720", "-o", out, "--replace"], { stdio: "ignore" });
      file = out;
    }

    process.stdout.write("uploading… ");
    const publicId = await upload(file, job.instagram ? job.key : job.name, job.folder);
    const base = `https://res.cloudinary.com/${cloud}/video/upload`;
    manifest[job.key] = {
      ...(job.instagram ? { instagram: job.instagram } : { file: job.label }),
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
console.log(failed ? `${failed} failed. Fix and run again; synced ones are skipped.` : "All videos synced. Commit content/video-manifest.json.");
process.exit(failed ? 1 : 0);
