"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import FlagBar from "./FlagBar";
import { site, whatsappLink } from "@/content/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/franchise", label: "Franchise" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-cream/85 backdrop-blur-md">
      <FlagBar className="h-1.5" />
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt={`${site.name} logo`}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full"
            priority
          />
          <span className="leading-tight">
            <span lang="kn" className="block font-display text-lg font-extrabold text-red">
              {site.nameKannada}
            </span>
            <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted">
              {site.tagline}
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={`rounded-lg px-3 py-2 font-semibold transition-colors hover:text-red ${
                  pathname === href ? "text-red underline decoration-gold decoration-4 underline-offset-8" : "text-ink"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-red ml-3 !min-h-10 !py-1.5 text-sm">
              Enquire Now
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-lg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span className={`h-0.5 w-6 bg-ink transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-ink transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-sand bg-cream px-4 pb-4 pt-2 md:hidden">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={`block rounded-lg px-3 py-3 font-display text-lg font-bold ${
                  pathname === href ? "bg-sand text-red" : "text-ink"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-red w-full">
              Enquire Now
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
