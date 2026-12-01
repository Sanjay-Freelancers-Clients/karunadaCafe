"use client";

import Image from "next/image";
import { useEffect } from "react";
import { site } from "@/content/site";
import { INTRO_KEY } from "@/lib/access";

/** Occasional brand intro (see INTRO_EVERY_DAYS). Animation + exit are pure CSS (globals.css .intro),
 *  so the page can never get stuck behind it; the inline script in layout skips it
 *  for recent visitors. */
export default function Intro() {
  useEffect(() => {
    // Remember only when it was actually shown, so frequent visitors still see it again later
    if (document.documentElement.classList.contains("no-intro")) return;
    try {
      localStorage.setItem(INTRO_KEY, String(Date.now()));
    } catch {}
  }, []);

  return (
    <div className="intro" aria-hidden>
      <div className="flex flex-col items-center">
        <div className="relative h-32 w-32">
          <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90">
            <circle className="intro-ring" cx="60" cy="60" r="54" fill="none" stroke="var(--color-gold)" strokeWidth="2.5" />
          </svg>
          <Image
            src="/logo.png"
            alt=""
            width={112}
            height={112}
            priority
            className="intro-logo absolute inset-2 h-28 w-28 rounded-full"
          />
        </div>
        <p className="intro-name mt-6 font-display text-2xl font-semibold text-white">{site.name}</p>
        <p className="intro-name mt-1 text-lg text-gold">{site.tagline}</p>
      </div>
    </div>
  );
}
