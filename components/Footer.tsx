import Image from "next/image";
import Link from "next/link";
import { site, telHref } from "@/content/site";
import { Instagram, Mail, MapPin, Phone } from "./Icons";

const explore = [
  ["/franchise", "Franchise"],
  ["/#outlets", "Outlets"],
  ["/menu", "Menu"],
  ["/gallery", "Gallery"],
  ["/contact", "Contact"],
  ["/privacy", "Privacy policy"],
];

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="" width={52} height={52} className="h-13 w-13 rounded-full" />
              <div>
                <p className="font-display text-xl font-semibold">{site.name}</p>
                <p className="text-sm text-gold">{site.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70">
              Fresh chai and filter coffee at everyday prices, now expanding beyond Karnataka.
            </p>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cream/85 hover:text-gold"
            >
              <Instagram />
              {site.instagramHandle}
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="text-sm font-semibold text-white/50">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {explore.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-cream/85 hover:text-gold">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold text-white/50">Corporate office</p>
            <ul className="mt-4 space-y-3.5 text-cream/85">
              <li className="flex gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" />
                <span>{site.address}</span>
              </li>
              <li>
                <a href={telHref} className="flex gap-3 hover:text-gold">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-gold" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:text-gold">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-gold" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-cream/10 py-6 text-xs text-cream/50 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>
            Built by{" "}
            <a href="https://www.vsanjay.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-cream/75 hover:text-gold">
              Sanjay
            </a>
            {" · "}
            <a href="tel:+919986639995" className="hover:text-gold">
              +91 99866 39995
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
