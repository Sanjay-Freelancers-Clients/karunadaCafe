/* ART library — SVG line-art placeholder tiles.
   TODO: replace with real photos/thumbnails; port exact art from prototype when available. */

const stroke = {
  fill: "none",
  stroke: "var(--color-ink-2)",
  strokeWidth: 5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const art: Record<string, React.ReactNode> = {
  chai: (
    <g {...stroke}>
      <path d="M75 70h50l-8 70a12 12 0 0 1-12 11h-10a12 12 0 0 1-12-11Z" />
      <path d="M80 92h40" strokeWidth={3} />
      <path d="M88 40c-4 8 4 12 0 20M104 34c-4 8 4 12 0 20" opacity={0.6} />
    </g>
  ),
  dabara: (
    <g {...stroke}>
      <path d="M70 60h60v34a30 22 0 0 1-60 0Z" />
      <path d="M58 128h84l-8 18H66Z" />
      <path d="M92 34c-4 8 4 12 0 18" opacity={0.6} />
    </g>
  ),
  gopura: (
    <g {...stroke}>
      <path d="M55 160h90M65 160v-24h70v24M75 136v-24h50v24M85 112V92h30v20M92 92V78h16v14" />
      <ellipse cx="100" cy="72" rx="12" ry="7" />
      <path d="M100 64V52" />
    </g>
  ),
  teapot: (
    <g {...stroke}>
      <path d="M70 90a30 30 0 0 1 60 0v20a30 24 0 0 1-60 0Z" />
      <path d="M130 95l22-12v26l-22-6M70 98l-14 4M96 60v-10h8v10" />
      <circle cx="100" cy="44" r="5" />
    </g>
  ),
  kiosk: (
    <g {...stroke}>
      <path d="M50 80l12-24h76l12 24Z" />
      <path d="M50 80c0 8 6 12 12 12s12-4 12-12c0 8 6 12 13 12s13-4 13-12c0 8 6 12 13 12s13-4 13-12c0 8 6 12 12 12s12-4 12-12" strokeWidth={3.5} />
      <path d="M60 96v60h80V96M72 156v-34h26v34M112 122h20v20h-20Z" />
    </g>
  ),
  family: (
    <g {...stroke}>
      <circle cx="72" cy="70" r="13" />
      <circle cx="128" cy="70" r="13" />
      <circle cx="100" cy="92" r="10" />
      <path d="M52 150c0-18 9-30 20-30s20 12 20 30M108 150c0-16 9-28 20-28s20 12 20 28M86 150c0-12 6-22 14-22s14 10 14 22" />
    </g>
  ),
};

export type ArtKey = keyof typeof art;

export default function GalleryArt({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={`${name} illustration`}>
      <rect width="200" height="200" fill="var(--color-sand)" />
      {art[name] ?? art.chai}
    </svg>
  );
}
