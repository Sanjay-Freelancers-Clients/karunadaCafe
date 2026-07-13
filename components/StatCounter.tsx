"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Stat = { value: number; prefix?: string; suffix?: string; label: string; labelKannada: string };

export default function StatCounter({ stats }: { stats: Stat[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      root.current?.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const obj = { n: 0 };
        gsap.to(obj, {
          n: target,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => (el.textContent = String(Math.round(obj.n))),
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="grid grid-cols-2 gap-6 md:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-2xl border-2 border-sand bg-cream p-6 text-center shadow-sm">
          <p className="font-display text-4xl font-extrabold text-red sm:text-5xl">
            {s.prefix}
            <span data-count={s.value}>{s.value}</span>
            {s.suffix}
          </p>
          <p className="mt-1 font-semibold text-ink">{s.label}</p>
          <p lang="kn" className="text-sm text-muted">{s.labelKannada}</p>
        </div>
      ))}
    </div>
  );
}
