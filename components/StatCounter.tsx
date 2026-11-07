"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export type Stat = { value: number; prefix?: string; suffix?: string; label: string };

/** Numbers count up once when the band scrolls into view. */
export default function StatCounter({ stats }: { stats: Stat[] }) {
  const root = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const el = root.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nums = [...el.querySelectorAll<HTMLElement>("[data-count]")];
    nums.forEach((n) => (n.textContent = "0"));
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      nums.forEach((n) => {
        const obj = { v: 0 };
        gsap.to(obj, {
          v: Number(n.dataset.count),
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => (n.textContent = String(Math.round(obj.v))),
        });
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <dl ref={root} className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
      {stats.map((s, i) => (
        <div key={s.label} className={`flex flex-col-reverse border-white/10 text-center ${i % 2 ? "border-l" : ""} ${i === 2 ? "md:border-l" : ""}`}>
          <dt className="mt-2 text-white/60">{s.label}</dt>
          <dd className="font-display text-5xl font-semibold text-gold sm:text-6xl">
            {s.prefix}
            <span data-count={s.value}>{s.value}</span>
            {s.suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}
