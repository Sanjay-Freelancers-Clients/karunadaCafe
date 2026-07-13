"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BackSkyline, FrontTemple, KumkumaSun } from "./TempleArt";
import FlagBar from "./FlagBar";
import { whatsappLink } from "@/content/site";
import { PLAY_UNMUTED_KEY } from "@/lib/access";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playUnmuted = async () => {
      video.defaultMuted = false;
      video.muted = false;
      video.volume = 1;
      setMuted(false);
      await video.play();
    };

    const start = async () => {
      sessionStorage.removeItem(PLAY_UNMUTED_KEY);

      try {
        await playUnmuted();
        return;
      } catch {
        /* browsers block sound until a gesture */
      }

      for (let i = 0; i < 20; i++) {
        await new Promise((r) => setTimeout(r, 50));
        try {
          await playUnmuted();
          return;
        } catch {
          /* keep trying unmuted only */
        }
      }

      const onGesture = () => {
        void playUnmuted().catch(() => {});
        window.removeEventListener("pointerdown", onGesture);
        window.removeEventListener("keydown", onGesture);
        window.removeEventListener("touchstart", onGesture);
      };
      window.addEventListener("pointerdown", onGesture);
      window.addEventListener("keydown", onGesture);
      window.addEventListener("touchstart", onGesture);
    };

    if (video.readyState >= 3) void start();
    else video.addEventListener("canplay", () => void start(), { once: true });
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(q(".hero-badge"), { y: 20, autoAlpha: 0, duration: 0.5 })
        .from(q(".hero-line"), { yPercent: 110, duration: 0.8, stagger: 0.15 }, "-=0.2")
        .from(q(".hero-para"), { y: 24, autoAlpha: 0, duration: 0.6 }, "-=0.4")
        .from(q(".hero-cta"), { y: 20, autoAlpha: 0, duration: 0.5, stagger: 0.12 }, "-=0.3")
        .from(q(".hero-video"), { x: 40, autoAlpha: 0, duration: 0.9 }, "-=0.6")
        .from(q(".hero-back"), { yPercent: 30, autoAlpha: 0, duration: 1 }, "-=0.6")
        .from(q(".hero-front"), { yPercent: 40, duration: 1 }, "<0.15")
        .from(q(".hero-sun"), { y: 80, autoAlpha: 0, duration: 1.2, ease: "power2.out" }, "<");

      const parallax = (sel: string, y: number) =>
        gsap.to(q(sel), {
          y,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      parallax(".hero-sun", -120);
      parallax(".hero-back", 60);
      parallax(".hero-front", 20);

      return () => tl.kill();
    });
    return () => mm.revert();
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;
    setMuted(next);
    video.muted = next;
    void video.play();
  };

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-gradient-to-b from-gold via-gold-2 to-sand"
      aria-label="Karunaada Cafe — Karnataka's own tea and coffee franchise"
    >
      <KumkumaSun className="hero-sun pointer-events-none absolute right-[8%] top-10 h-36 w-36 sm:h-52 sm:w-52" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 pb-56 pt-16 sm:pb-72 sm:pt-24 lg:grid-cols-2">
        <div>
          <p className="hero-badge inline-flex items-center gap-2 rounded-full border border-ink/20 bg-cream/70 px-4 py-1.5 text-sm font-bold text-ink-2 backdrop-blur">
            <FlagBar className="h-3 w-6" />
            90+ Outlets Across Karnataka
          </p>

          <h1 className="mt-6 font-display font-extrabold leading-tight text-ink">
            <span className="block overflow-hidden">
              <span lang="kn" className="hero-line block text-4xl text-red sm:text-6xl">
                ಕರುನಾಡ ಕೆಫೆ
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line block text-3xl sm:text-5xl">With Culture &amp; Taste</span>
            </span>
          </h1>

          <p className="hero-para mt-5 max-w-xl text-lg text-ink-2">
            Karnataka&apos;s own tea &amp; coffee franchise. Authentic chai from{" "}
            <strong>₹10</strong>, filter coffee brewed the old way, and the warmth of
            Kannada culture in every cup — now growing across 90+ outlets.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/franchise" className="hero-cta btn btn-red">
              Own a Franchise
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hero-cta btn btn-outline">
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="hero-video relative mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:ml-auto lg:mr-0">
          <div className="relative overflow-hidden rounded-3xl border-4 border-ink/15 bg-ink shadow-2xl shadow-ink/25">
            <video
              ref={videoRef}
              className="aspect-[9/16] w-full object-cover"
              src="/hero-cafe.mp4"
              autoPlay
              loop
              playsInline
              preload="auto"
              aria-label="Karunaada Cafe in action"
            />
            <button
              type="button"
              onClick={toggleMute}
              className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-ink/80 text-cream backdrop-blur transition hover:bg-ink"
              aria-label={muted ? "Unmute video" : "Mute video"}
            >
              {muted ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                  <path d="M4.3 3.7 3 5l4.6 4.6H3v5h4l5 4V12.8L16.3 16a6.5 6.5 0 0 1-1.8 1.1l1.1 1.1A8 8 0 0 0 18 12.5l1.7 1.7.1.3V12a9.9 9.9 0 0 0-2.2-6.1L19 4.5 17.6 3l-3.3 3.3L5.7 5l-1.4-1.3Zm8.2 2.5-1.7 1.7 1.7 1.7V6.2ZM12 18.5l-3.5-2.8H5v-3h2.2L3.7 9.2 3 9.9v6.6h4l5 4v-2Z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                  <path d="M3 9v6h4l5 4V5L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8.2v7.5a4.5 4.5 0 0 0 2.5-3.7ZM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6Z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      <BackSkyline className="hero-back pointer-events-none absolute bottom-0 left-0 h-40 w-full sm:h-56" />
      <FrontTemple className="hero-front pointer-events-none absolute bottom-0 left-0 h-48 w-full sm:h-72" />
    </section>
  );
}
