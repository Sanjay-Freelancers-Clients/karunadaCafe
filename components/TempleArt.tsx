/* Hero silhouette layers. TODO: swap paths for exact SVGs from karunaada-cafe-prototype-v4.html
   (prototype absent at build time — drawn to spec: back gopura skyline, front Hampi chariot +
   stepped gopuras + shrine domes + red flag, kumkuma sun). */

export function KumkumaSun({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <circle cx="100" cy="100" r="72" fill="var(--color-red-hot)" opacity="0.9" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="var(--color-red-hot)" strokeWidth="3" opacity="0.35" />
    </svg>
  );
}

/** Distant gopura skyline — bronze, low opacity */
export function BackSkyline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 220" className={className} preserveAspectRatio="xMidYMax slice" aria-hidden>
      <g fill="var(--color-muted)" opacity="0.35">
        <polygon points="60,220 60,120 90,120 90,90 130,90 130,120 160,120 160,220" />
        <polygon points="110,90 125,55 140,90" />
        <polygon points="300,220 300,140 420,140 420,220" />
        <polygon points="330,140 360,80 390,140" />
        <rect x="352" y="60" width="16" height="24" />
        <polygon points="600,220 600,100 640,100 640,70 700,70 700,100 740,100 740,220" />
        <polygon points="650,70 670,30 690,70" />
        <polygon points="920,220 920,150 1020,150 1020,220" />
        <polygon points="945,150 970,95 995,150" />
        <polygon points="1180,220 1180,110 1220,110 1220,85 1270,85 1270,110 1310,110 1310,220" />
        <polygon points="1225,85 1245,45 1265,85" />
      </g>
    </svg>
  );
}

/** Foreground layer — Hampi stone chariot (gold wheels, red flag), stepped gopuras, shrine domes */
export function FrontTemple({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 300" className={className} preserveAspectRatio="xMidYMax slice" aria-hidden>
      {/* ground */}
      <rect x="0" y="288" width="1440" height="12" fill="var(--color-ink)" />

      {/* left stepped gopura */}
      <g fill="var(--color-ink)">
        <rect x="80" y="230" width="220" height="60" />
        <rect x="105" y="190" width="170" height="40" />
        <rect x="130" y="155" width="120" height="35" />
        <rect x="155" y="125" width="70" height="30" />
        <rect x="175" y="100" width="30" height="25" />
        <ellipse cx="190" cy="96" rx="22" ry="12" />
        <rect x="186" y="70" width="8" height="20" />
      </g>

      {/* shrine domes cluster */}
      <g fill="var(--color-ink)">
        <rect x="380" y="250" width="180" height="40" />
        <path d="M400 250 v-30 a35 35 0 0 1 70 0 v30 Z" />
        <path d="M490 250 v-22 a26 26 0 0 1 52 0 v22 Z" />
        <rect x="432" y="205" width="6" height="14" />
      </g>

      {/* Hampi stone chariot — centre */}
      <g>
        <rect x="640" y="150" width="160" height="110" fill="var(--color-ink)" />
        <polygon points="640,150 720,105 800,150" fill="var(--color-ink)" />
        <rect x="700" y="190" width="40" height="70" rx="20" fill="var(--color-ink-2)" />
        {/* gold wheels */}
        <g stroke="var(--color-gold)" strokeWidth="6" fill="none">
          <circle cx="672" cy="262" r="26" />
          <circle cx="768" cy="262" r="26" />
          <path d="M672 236v52M646 262h52M654 244l36 36M690 244l-36 36" strokeWidth="3.5" />
          <path d="M768 236v52M742 262h52M750 244l36 36M786 244l-36 36" strokeWidth="3.5" />
        </g>
        {/* red flag on the chariot */}
        <rect x="717" y="60" width="4" height="48" fill="var(--color-ink)" />
        <polygon points="721,62 758,72 721,84" fill="var(--color-red)" />
      </g>

      {/* right stepped gopura */}
      <g fill="var(--color-ink)">
        <rect x="1050" y="220" width="260" height="70" />
        <rect x="1080" y="180" width="200" height="40" />
        <rect x="1110" y="148" width="140" height="32" />
        <rect x="1140" y="120" width="80" height="28" />
        <rect x="1165" y="95" width="30" height="25" />
        <ellipse cx="1180" cy="91" rx="24" ry="13" />
        <rect x="1176" y="62" width="8" height="22" />
      </g>

      {/* small shrine right edge */}
      <g fill="var(--color-ink)">
        <rect x="1370" y="252" width="70" height="38" />
        <path d="M1378 252 v-20 a24 24 0 0 1 48 0 v20 Z" />
      </g>
    </svg>
  );
}
