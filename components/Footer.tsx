import Image from "next/image";
import Link from "next/link";
import FlagBar from "./FlagBar";
import { site, whatsappLink } from "@/content/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <FlagBar className="h-1.5" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src="/logo.png"
            alt={`${site.name} logo`}
            width={64}
            height={64}
            className="h-16 w-16 rounded-full"
          />
          <p lang="kn" className="mt-3 font-display text-2xl font-extrabold text-gold">{site.nameKannada}</p>
          <p className="mt-1 text-sm uppercase tracking-[0.25em] text-sand/70">{site.tagline}</p>
          <p className="mt-4 max-w-xs text-sm text-sand/80">
            Karnataka&apos;s own tea &amp; coffee franchise — 90+ outlets serving culture in every cup.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="font-display font-bold text-gold-2">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              ["/", "Home"],
              ["/menu", "Menu"],
              ["/gallery", "Gallery"],
              ["/franchise", "Franchise"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-sand/80 hover:text-gold">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-display font-bold text-gold-2">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-sand/80">
            <li><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-gold">{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a></li>
            <li>{site.address}</li>
          </ul>
        </div>
        <div>
          <p className="font-display font-bold text-gold-2">Follow Us</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-sand/80 hover:text-gold">
                Instagram — @karunaada_cafe_
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-sand/80 hover:text-gold">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-2 px-4 py-4 text-center text-xs text-sand/60">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.{" "}
          <span lang="kn">ಸಿರಿಗನ್ನಡಂ ಗೆಲ್ಗೆ</span>
        </p>
        <p className="mt-2">
          Built by{" "}
          <a
            href="https://www.vsanjay.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gold hover:underline"
          >
            Sanjay
          </a>
          {" · "}
          <a href="tel:+919986639995" className="hover:text-gold">
            +91 99866 39995
          </a>
        </p>
      </div>
    </footer>
  );
}
