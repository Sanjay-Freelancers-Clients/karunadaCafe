"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { galleryItems, type GalleryItem } from "@/content/gallery";
import GalleryArt from "./GalleryArt";
import Lightbox from "./Lightbox";

const filters = [
  { key: "all", label: "All" },
  { key: "outlet", label: "Outlets" },
  { key: "reel", label: "Reels" },
  { key: "short", label: "Shorts" },
  { key: "photo", label: "Photos" },
] as const;

const typeBadge: Record<GalleryItem["type"], string> = {
  outlet: "Outlet",
  reel: "Reel",
  short: "Short",
  photo: "Photo",
};

export default function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");
  const [active, setActive] = useState<GalleryItem | null>(null);
  const grid = useRef<HTMLUListElement>(null);

  const visible = galleryItems.filter((i) => filter === "all" || i.type === filter);

  const applyFilter = (key: typeof filter) => {
    if (key === filter) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !grid.current) {
      setFilter(key);
      return;
    }
    gsap.to(grid.current.children, {
      autoAlpha: 0,
      scale: 0.92,
      duration: 0.2,
      stagger: 0.02,
      onComplete: () => {
        setFilter(key);
        requestAnimationFrame(() => {
          if (!grid.current) return;
          gsap.fromTo(
            grid.current.children,
            { autoAlpha: 0, scale: 0.92, y: 16 },
            { autoAlpha: 1, scale: 1, y: 0, duration: 0.35, stagger: 0.05, ease: "power2.out" }
          );
        });
      },
    });
  };

  return (
    <div>
      <div role="group" aria-label="Filter gallery" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={filter === f.key}
            onClick={() => applyFilter(f.key)}
            className={`rounded-full border-2 px-5 py-2 font-display font-bold transition-colors ${
              filter === f.key
                ? "border-red bg-red text-cream"
                : "border-sand bg-cream text-ink hover:border-gold"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* grid-flow-dense so tall/wide tiles leave no gaps after filtering */}
      <ul ref={grid} className="mt-8 grid grid-flow-dense grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((item) => (
          <li
            key={item.title}
            className={`${item.size === "tall" ? "row-span-2" : ""} ${item.size === "wide" ? "col-span-2" : ""}`}
          >
            <button
              type="button"
              onClick={() => setActive(item)}
              className="group relative block h-full w-full overflow-hidden rounded-2xl border-2 border-sand text-left"
            >
              <GalleryArt name={item.art} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" />
              <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
                {typeBadge[item.type]}
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-4 pb-3 pt-8 font-display font-bold text-cream">
                {item.title}
                {item.location && <span className="block text-xs font-normal text-sand/80">{item.location}</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {active && <Lightbox item={active} onClose={() => setActive(null)} />}
    </div>
  );
}
