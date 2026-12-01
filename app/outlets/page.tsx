import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/Heading";
import { cityPages, mapsHref, outlets, slugify } from "@/content/outlets";

export const metadata: Metadata = {
  title: "All outlets",
  description: `Every Karunaada Cafe outlet in one list: ${outlets.length} outlets across Karnataka, with directions.`,
};

/** Server rendered, so search engines see every outlet (the home page shows only the first few). */
export default function OutletsPage() {
  const cities = [...new Set(outlets.map((o) => o.city))].sort();
  return (
    <>
      <PageHeader title="All Karunaada Cafe outlets" intro={`${outlets.length} outlets across Karnataka, listed by city.`} />
      <div className="mx-auto max-w-6xl columns-1 gap-12 px-4 py-16 sm:columns-2 lg:columns-3">
        {cities.map((city) => {
          const list = outlets.filter((o) => o.city === city);
          const hasPage = cityPages.some((c) => c.city === city);
          return (
            <section key={city} id={slugify(city)} className="mb-10 break-inside-avoid-column">
              <h2 className="font-display text-xl font-semibold text-ink">
                {hasPage ? (
                  <Link href={`/franchise/${slugify(city)}`} className="underline underline-offset-4 hover:text-brand">
                    {city}
                  </Link>
                ) : (
                  city
                )}{" "}
                <span className="text-muted">({list.length})</span>
              </h2>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {list.map((o, i) => (
                  <li key={i} className="flex items-baseline justify-between gap-4 py-2.5">
                    <span className="text-ink-2">{o.area}</span>
                    <a
                      href={mapsHref(o)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Directions to ${o.area}, ${o.city}`}
                      className="text-sm font-semibold text-brand hover:underline"
                    >
                      Directions
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
