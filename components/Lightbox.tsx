"use client";

import { useEffect, useRef } from "react";
import type { GalleryItem } from "@/content/gallery";
import GalleryArt from "./GalleryArt";

export default function Lightbox({ item, onClose }: { item: GalleryItem; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const box = ref.current!;
    box.querySelector<HTMLElement>("button, a, iframe")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        // focus trap
        const focusables = box.querySelectorAll<HTMLElement>("button, a[href], iframe");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [onClose]);

  const isEmbed = (item.type === "reel" || item.type === "short") && item.embedUrl;
  const isInstagram = item.embedUrl?.includes("instagram.com");

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-cream">
        <div className="flex items-center justify-between px-5 py-3">
          <p className="font-display font-bold text-ink">
            {item.title}
            {item.location && <span className="ml-2 text-sm font-normal text-muted">{item.location}</span>}
          </p>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-2 text-2xl leading-none text-ink hover:text-red">
            ×
          </button>
        </div>
        {isEmbed ? (
          isInstagram ? (
            /* Instagram doesn't allow plain-URL iframes — link out until real embed URLs arrive. TODO */
            <a
              href={item.embedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-sand p-10 text-center"
            >
              <GalleryArt name={item.art} className="mx-auto h-48 w-48 rounded-xl" />
              <span className="btn btn-red mt-6">Watch on Instagram ↗</span>
            </a>
          ) : (
            <div className="aspect-video bg-ink">
              <iframe
                src={item.embedUrl}
                title={item.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          )
        ) : item.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.thumbnail} alt={item.title} className="max-h-[70vh] w-full object-contain" />
        ) : (
          <GalleryArt name={item.art} className="max-h-[70vh] w-full" />
        )}
      </div>
    </div>
  );
}
