"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Reel } from "@/content/videos";
import { Volume, VolumeOff } from "./Icons";

/** Hero video in three steps: poster image (first paint), then a short silent loop once the page
 *  has loaded, then the full video with sound when the visitor taps the button. */
export default function HeroVideo({ reel }: { reel: Reel }) {
  const video = useRef<HTMLVideoElement>(null);
  const [stage, setStage] = useState<"poster" | "loop" | "full">("poster");
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    if (!reel.loop || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    // wait for the intro to leave first, if it is playing on this visit
    const wait = document.documentElement.classList.contains("no-intro") ? 800 : 2400;
    const start = () => (timer = setTimeout(() => setStage((s) => (s === "poster" ? "loop" : s)), wait));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, [reel.loop]);

  const onClick = () => {
    if (stage !== "full") {
      // flushSync so the new <video> exists while we are still inside the tap (iOS needs that for sound)
      flushSync(() => {
        setStage("full");
        setMuted(false);
      });
      const v = video.current!;
      document.querySelectorAll<HTMLVideoElement>("video[data-reel]").forEach((o) => o !== v && o.pause());
      void v.play().catch(() => {
        v.muted = true;
        setMuted(true);
        void v.play().catch(() => {});
      });
      return;
    }
    const v = video.current!;
    v.muted = !muted;
    setMuted(!muted);
    void v.play();
  };

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-ink shadow-[0_30px_60px_-24px_rgb(43_22_9/0.55)] ring-8 ring-white">
      {/* Plain <img>: Cloudinary already sizes and converts it */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={reel.poster} alt="" width={640} height={1138} fetchPriority="high" className="aspect-[9/16] h-auto w-full object-cover" />
      {stage === "loop" && (
        <video key="loop" src={reel.loop} autoPlay muted loop playsInline aria-hidden className="absolute inset-0 h-full w-full object-cover" />
      )}
      {stage === "full" && (
        <video key="full" ref={video} data-reel src={reel.src} poster={reel.poster} loop playsInline aria-label={reel.title} className="absolute inset-0 h-full w-full object-cover" />
      )}
      <button
        type="button"
        onClick={onClick}
        className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-ink/70 text-white backdrop-blur transition-colors hover:bg-ink"
        aria-label={stage !== "full" ? `Play with sound: ${reel.title}` : muted ? "Unmute video" : "Mute video"}
      >
        {muted ? <VolumeOff /> : <Volume />}
      </button>
    </div>
  );
}
