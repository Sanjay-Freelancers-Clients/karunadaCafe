import type { Metadata } from "next";
import { Anek_Kannada } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Intro from "@/components/Intro";
import { INTRO_KEY } from "@/lib/access";
import SiteChrome from "@/components/SiteChrome";
import { site } from "@/content/site";
import "./globals.css";

// One family for Kannada and Latin; the width axis gives display type its character.
const anek = Anek_Kannada({
  subsets: ["kannada", "latin"],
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
  openGraph: { siteName: site.name, type: "website", locale: "en_IN" },
};

// Runs before paint: skip the intro if it already played this session
const introScript = `try{if(sessionStorage.getItem("${INTRO_KEY}"))document.documentElement.classList.add("no-intro")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={anek.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <SiteChrome>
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
