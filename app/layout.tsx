import type { Metadata } from "next";
import { headers } from "next/headers";
import { Anek_Kannada, Baloo_Tamma_2 } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { site } from "@/content/site";
import "./globals.css";

const baloo = Baloo_Tamma_2({
  subsets: ["latin", "kannada"],
  weight: ["600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

const anek = Anek_Kannada({
  subsets: ["latin", "kannada"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-anek",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Karunaada Cafe — ಕರುನಾಡ ಕೆಫೆ | Karnataka's Own Tea & Coffee Franchise",
    template: `%s · ${site.name}`,
  },
  description:
    "Karunaada Cafe is Karnataka's own tea & coffee franchise with 90+ outlets — authentic chai from ₹10 and filter coffee with Kannada culture. A tea franchise in Karnataka you can own for under 10 lakhs.",
  metadataBase: new URL(site.url),
  openGraph: { siteName: site.name, type: "website", locale: "en_IN" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const isAccessGate = (await headers()).get("x-access-gate") === "1";

  return (
    <html lang="en" className={`${baloo.variable} ${anek.variable}`}>
      <body>
        {!isAccessGate && (
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-red focus:px-4 focus:py-2 focus:text-cream"
          >
            Skip to content
          </a>
        )}
        {!isAccessGate && <Nav />}
        <main id="main">{children}</main>
        {!isAccessGate && <Footer />}
        {!isAccessGate && <WhatsAppFloat />}
      </body>
    </html>
  );
}
