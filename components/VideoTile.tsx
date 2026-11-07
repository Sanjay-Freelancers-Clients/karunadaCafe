import ReelCard from "./ReelCard";
import { instagramEmbedUrl, resolveVideo, type VideoEntry } from "@/content/videos";

/** Plays the video natively once synced; until then falls back to the official Instagram embed. */
export default function VideoTile({ video }: { video: VideoEntry }) {
  const reel = resolveVideo(video);
  if (reel) return <ReelCard reel={reel} />;

  const embed = video.instagram && instagramEmbedUrl(video.instagram);
  if (!embed) return null;
  return (
    <iframe
      src={embed}
      title={`${video.title} on Instagram`}
      loading="lazy"
      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
      className="h-[620px] w-full rounded-2xl border border-line bg-white"
    />
  );
}
