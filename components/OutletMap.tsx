"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { KA_PATH, KA_VIEWBOX, project } from "@/content/karnataka";
import { mapsHref, outlets, type Outlet } from "@/content/outlets";
import { ArrowRight, MapPin } from "./Icons";

const pct = (o: Outlet) => {
  const { x, y } = project(o.lat, o.lng);
  return { left: `${(x / KA_VIEWBOX.w) * 100}%`, top: `${(y / KA_VIEWBOX.h) * 100}%` };
};

const FIRST_ROWS = 9;

export default function OutletMap() {
  const root = useRef<HTMLDivElement>(null);
  const [city, setCity] = useState<string | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const cities = useMemo(() => {
    const counts = new Map<string, number>();
    outlets.forEach((o) => counts.set(o.city, (counts.get(o.city) ?? 0) + 1));
    return [...counts].sort((a, b) => b[1] - a[1]);
  }, []);

  // Pins pop in when the map scrolls into view (CSS animation; skipped for reduced motion)
  useEffect(() => {
    const el = root.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.pins = "waiting";
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      el.dataset.pins = "in";
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const matching = outlets.map((o, i) => [o, i] as const).filter(([o]) => !city || o.city === city);
  const rows = showAll ? matching : matching.slice(0, FIRST_ROWS);

  const selected = active !== null ? outlets[active] : null;

  return (
    <div ref={root} className="outlet-map grid items-start gap-10 lg:grid-cols-[1fr_1fr]">
      {/* Map */}
      <div className="relative mx-auto w-full max-w-[420px]" onClick={(e) => e.target === e.currentTarget && setActive(null)}>
        <svg viewBox={`0 0 ${KA_VIEWBOX.w} ${KA_VIEWBOX.h}`} className="h-auto w-full" role="img" aria-label="Map of Karnataka showing Karunaada Cafe outlets">
          <defs>
            <pattern id="ka-dots" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="7" cy="7" r="1.6" fill="var(--color-brand-2)" opacity="0.18" />
            </pattern>
          </defs>
          <path d={KA_PATH} fill="var(--color-sand)" stroke="var(--color-brand-2)" strokeWidth="2.5" strokeLinejoin="round" />
          <path d={KA_PATH} fill="url(#ka-dots)" />
        </svg>

        {outlets.map((o, i) => {
          const dim = city !== null && o.city !== city;
          const isActive = active === i;
          return (
            <button
              key={i}
              type="button"
              onClick={() => setActive(isActive ? null : i)}
              aria-label={`${o.area}, ${o.city}`}
              aria-pressed={isActive}
              style={{ ...pct(o), animationDelay: `${(i * 37) % 100}0ms` }}
              className={`map-pin absolute -translate-x-1/2 -translate-y-full p-1 transition-opacity ${dim ? "opacity-25" : "opacity-100"} ${isActive ? "z-20" : "z-10"}`}
            />
          );
        })}

        {selected && (
          <div
            role="status"
            // keep the 14rem card inside the map near the coast/borders
            style={{ top: pct(selected).top, left: `clamp(7rem, ${pct(selected).left}, calc(100% - 7rem))` }}
            className="absolute z-30 w-56 -translate-x-1/2 translate-y-2 rounded-2xl border border-line bg-white p-4 text-left shadow-xl"
          >
            <p className="font-display text-lg font-semibold text-ink">{selected.area}</p>
            <p className="text-sm text-muted">
              Karunaada Cafe, {selected.city}
            </p>
            <a
              href={mapsHref(selected)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              Get directions
              <ArrowRight />
            </a>
          </div>
        )}
      </div>

      {/* City list */}
      <div className="lg:pt-6">
        <label htmlFor="outlet-city" className="block text-sm font-semibold text-ink">
          Filter by city
        </label>
        <select
          id="outlet-city"
          value={city ?? ""}
          onChange={(e) => {
            setCity(e.target.value || null);
            setActive(null);
            setShowAll(false);
          }}
          className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-ink focus:border-brand"
        >
          <option value="">All cities ({outlets.length})</option>
          {cities.map(([c, n]) => (
            <option key={c} value={c}>
              {c} ({n})
            </option>
          ))}
        </select>

        <ul className="mt-6 max-h-96 divide-y divide-line overflow-y-auto rounded-2xl border border-line bg-white">
          {rows.map(([o, i]) => (
              <li
                key={i}
                className={`flex items-center gap-3 pr-5 transition-colors hover:bg-sand/60 ${active === i ? "bg-sand/70" : ""}`}
              >
                <button type="button" onClick={() => setActive(i)} className="flex flex-1 items-center gap-3 py-3.5 pl-5 text-left">
                  <MapPin className="h-4 w-4 shrink-0 text-brand-2" />
                  <span>
                    <span className="block font-semibold text-ink">{o.area}</span>
                    <span className="block text-sm text-muted">{o.city}</span>
                  </span>
                </button>
                <a
                  href={mapsHref(o)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-brand hover:underline"
                  aria-label={`Directions to ${o.area}, ${o.city}`}
                >
                  Directions
                </a>
              </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
          {matching.length > FIRST_ROWS && (
            <button type="button" onClick={() => setShowAll(!showAll)} aria-expanded={showAll} className="btn btn-ghost btn-sm">
              {showAll ? "Show fewer" : `Show all ${matching.length} outlets`}
            </button>
          )}
          <Link href="/outlets" className="text-brand underline underline-offset-4 hover:text-ink">
            See every outlet on one page
          </Link>
        </div>
      </div>
    </div>
  );
}
