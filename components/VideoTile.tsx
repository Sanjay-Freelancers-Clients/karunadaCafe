import LazyVideo from "./LazyVideo";
import { instagramEmbedUrl, resolveVideo, type VideoEntry } from "@/content/videos";

/** A tap-to-load video once synced; until then falls back to the official Instagram embed. */
export default function VideoTile({ video, autoplayFirstVisit }: { video: VideoEntry; autoplayFirstVisit?: boolean }) {
  const reel = resolveVideo(video);
  if (reel) return <LazyVideo reel={reel} autoplayFirstVisit={autoplayFirstVisit} />;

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
