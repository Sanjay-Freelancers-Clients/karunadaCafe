import type { Metadata } from "next";
import Script from "next/script";
import { Anek_Kannada } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Attribution from "@/components/Attribution";
import Intro from "@/components/Intro";
import { INTRO_EVERY_DAYS, INTRO_KEY } from "@/lib/access";
import SiteChrome from "@/components/SiteChrome";
import { site } from "@/content/site";
import "./globals.css";

// One family for Latin and Kannada; the width axis gives display type its character.
// Only the Latin files are preloaded (latin-ext has ₹). The 300 KB Kannada file still exists and the
// browser fetches it only if a page actually shows Kannada characters.
const anek = Anek_Kannada({
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  axes: ["wdth"],
  variable: "--font-anek",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Karunaada Cafe | Tea & Coffee Franchise from ₹1.49 Lakh",
    template: `%s · ${site.name}`,
  },
  description:
    "Karunaada Cafe serves chai from ₹12 and filter coffee. Open your own outlet from ₹1,49,000 with branding, equipment, tea powder stock and training included.",
  metadataBase: new URL(site.url),
  // "./" = each page's own URL, so Google knows the one official address for every page
  alternates: { canonical: "./" },
  openGraph: { siteName: site.name, type: "website", locale: "en_IN", url: "./" },
  twitter: { card: "summary_large_image" },
  // Google Search Console "HTML tag" verification. Paste only the content="…" value into this variable.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
};

// Google Tag Manager. Only loads on the live site, so local testing doesn't count as visits.
// Add Google Analytics, Ads and Meta tags inside the GTM dashboard (no code changes needed).
// Two containers, loaded once each. Override with NEXT_PUBLIC_GTM_IDS="GTM-AAA,GTM-BBB".
const GTM_IDS = (process.env.NEXT_PUBLIC_GTM_IDS || "GTM-PB7HR2F5,GTM-T74KKM49").split(",").map((id) => id.trim()).filter(Boolean);
const gtmEnabled = process.env.NODE_ENV === "production";

// Runs before paint: skip the intro if this visitor saw it recently
const introScript = `try{var t=+localStorage.getItem("${INTRO_KEY}");if(t&&Date.now()-t<${INTRO_EVERY_DAYS}*864e5)document.documentElement.classList.add("no-intro")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={anek.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        {/* Loads after the page is idle. Events pushed earlier wait in dataLayer, so none are lost. */}
        {gtmEnabled && (
          <Script id="gtm" strategy="lazyOnload">
            {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});${JSON.stringify(GTM_IDS)}.forEach(function(id){var j=document.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+id;document.head.appendChild(j)});`}
          </Script>
        )}
        {gtmEnabled && (
          <noscript>
            {GTM_IDS.map((id) => (
              <iframe key={id} src={`https://www.googletagmanager.com/ns.html?id=${id}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
            ))}
          </noscript>
        )}
        <SiteChrome>
          <Attribution />
          <Intro />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <Nav />
        </SiteChrome>
        <main id="main">{children}</main>
        <SiteChrome>
          <Footer />
          <WhatsAppFloat />
        </SiteChrome>
      </body>
    </html>
  );
}
