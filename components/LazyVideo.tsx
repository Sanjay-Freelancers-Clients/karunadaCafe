"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Reel } from "@/content/videos";
import { Instagram, Play, Volume, VolumeOff } from "./Icons";

/** Shows only a poster image until tapped; no video bytes are downloaded before that.
 *  Tap to play with sound, tap again to pause. Only one video plays at a time. */
export default function LazyVideo({ reel, className = "" }: { reel: Reel; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const toggle = async () => {
    // flushSync so the new <video> exists while we are still inside the tap (iOS needs that for sound)
    if (!mounted) flushSync(() => setMounted(true));
    const v = video.current!;
    if (!v.paused) return v.pause();
    document.querySelectorAll<HTMLVideoElement>("video[data-reel]").forEach((o) => o !== v && o.pause());
    v.muted = muted;
    try {
      await v.play();
    } catch {
      v.muted = true;
      setMuted(true);
      await v.play().catch(() => {});
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = video.current!;
    v.muted = !muted;
    setMuted(!muted);
    void v.play();
  };

  return (
    <div className={`group relative aspect-[9/16] overflow-hidden rounded-2xl bg-ink ${className}`}>
      {reel.poster && (
        // Plain <img>: Cloudinary already sizes and converts it
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={reel.poster}
          alt=""
          width={480}
          height={854}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      )}
      {mounted && (
        <video
          ref={video}
          data-reel
          src={reel.src}
          poster={reel.poster}
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label={reel.title}
        />
      )}

      {/* Tap target for touch and keyboard. Stays mounted, so keyboard focus is kept after the video appears. */}
      <button
        type="button"
        onClick={toggle}
        className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-ink/80 via-transparent to-transparent"
        aria-label={`${playing ? "Pause" : "Play"} ${reel.title}`}
      >
        <span
          className={`flex h-14 w-14 items-center justify-center rounded-full bg-cream/90 text-brand shadow-lg transition-opacity ${
            playing ? "opacity-0" : "opacity-100"
          }`}
          aria-hidden
        >
          <Play />
        </span>
      </button>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
        <p className="font-medium text-cream">{reel.title}</p>
      </div>

      <div className="absolute right-3 top-3 flex gap-2">
        {playing && (
          <button
            type="button"
            onClick={toggleMute}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/70 text-cream backdrop-blur hover:bg-ink"
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? <VolumeOff className="h-4 w-4" /> : <Volume className="h-4 w-4" />}
          </button>
        )}
        {reel.instagramUrl && (
          <a
            href={reel.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/70 text-cream backdrop-blur hover:bg-ink"
            aria-label={`Open “${reel.title}” on Instagram`}
          >
            <Instagram />
          </a>
        )}
      </div>
    </div>
  );
}
