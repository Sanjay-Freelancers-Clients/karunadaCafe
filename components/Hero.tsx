"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PLAY_UNMUTED_KEY } from "@/lib/access";
import { whatsappLink } from "@/content/site";
import { heroVideo, resolveVideo } from "@/content/videos";

// Falls back to the bundled clip if the hero is an Instagram link that hasn't been synced yet
const hero = resolveVideo(heroVideo) ?? { src: "/hero-cafe.mp4", poster: undefined };
import { ArrowRight, Check, Volume, VolumeOff } from "./Icons";

const proof = ["Chai from ₹12", "Franchise from ₹1.49 Lakh", "End-to-end setup support"];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    sessionStorage.removeItem(PLAY_UNMUTED_KEY);

    // Try with sound (works once the visitor has interacted, e.g. after the access gate);
    // otherwise fall back to muted autoplay so the video never sits frozen.
    video.muted = false;
    video
      .play()
      .then(() => setMuted(false))
      .catch(() => {
        video.muted = true;
        setMuted(true);
        void video.play().catch(() => {});
      });
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      // Wait for the CSS intro to clear when it's playing this load
      const delay = document.documentElement.classList.contains("no-intro") ? 0 : 1.7;
      gsap
        .timeline({ delay, defaults: { ease: "power3.out" } })
        .from(q(".hero-in"), { y: 28, autoAlpha: 0, duration: 0.7, stagger: 0.1 })
        .from(q(".hero-media"), { y: 40, autoAlpha: 0, duration: 0.9 }, "-=0.6")
        .from(q(".hero-chip"), { scale: 0.8, autoAlpha: 0, duration: 0.5, stagger: 0.12, ease: "back.out(1.6)" }, "-=0.4");
    });
    return () => mm.revert();
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !muted;
    setMuted(!muted);
    void video.play();
  };

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-[radial-gradient(60%_60%_at_85%_20%,rgb(200_150_46/0.22),transparent_70%),radial-gradient(50%_50%_at_0%_100%,rgb(122_62_29/0.10),transparent_70%)]"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24 lg:pt-20">
        <div>
          <p className="hero-in inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1.5 text-sm font-medium text-ink-2">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden />
            Now expanding beyond Karnataka
          </p>

          <h1 className="hero-in mt-6 font-display text-5xl font-semibold leading-none text-ink sm:text-6xl">
            Honest chai.
            <br />
            Real filter coffee.
            <br />
            <span className="text-brand-2">A franchise built on both.</span>
          </h1>

          <p className="hero-in mt-6 max-w-xl text-lg text-ink-2">
            Karunaada Cafe serves fresh tea and coffee at prices everyone can afford, every single day.
            Partner with a proven brand and open your own outlet with full setup, training and supply
            support.
          </p>

          <div className="hero-in mt-8 flex flex-wrap gap-3">
            <Link href="/#plans" className="btn btn-primary">
              Explore franchise plans
              <ArrowRight />
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Chat on WhatsApp
            </a>
          </div>

          <ul className="hero-in mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-2">
            {proof.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-brand-2" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-media relative mx-auto w-full max-w-xs lg:mr-0">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink shadow-[0_30px_60px_-24px_rgb(43_22_9/0.55)] ring-8 ring-white">
            <video
              ref={videoRef}
              className="aspect-[9/16] w-full object-cover"
              src={hero.src}
              poster={hero.poster}
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Inside a Karunaada Cafe outlet"
            />
            <button
              type="button"
              onClick={toggleMute}
              className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-ink/70 text-white backdrop-blur transition-colors hover:bg-ink"
              aria-label={muted ? "Unmute video" : "Mute video"}
            >
              {muted ? <VolumeOff /> : <Volume />}
            </button>
          </div>

          <div className="hero-chip absolute -left-6 top-10 rounded-2xl bg-white px-4 py-3 shadow-lg sm:-left-14">
            <p className="font-display text-2xl font-semibold text-brand">₹12</p>
            <p className="text-xs font-medium text-muted">Chai starts at</p>
          </div>
          <div className="hero-chip absolute -right-4 bottom-20 rounded-2xl bg-brand px-4 py-3 text-white shadow-lg sm:-right-10">
            <p className="font-display text-2xl font-semibold text-gold">₹1.49L</p>
            <p className="text-xs font-medium text-white/80">Franchise from</p>
          </div>
        </div>
      </div>
    </section>
  );
}
