"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, telHref } from "@/content/site";
import { Close, Menu, Phone } from "./Icons";

const links = [
  { href: "/franchise", label: "Franchise" },
  { href: "/#outlets", label: "Outlets" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled || open
          ? "border-b border-line bg-white/90 backdrop-blur-md"
          : "border-b border-transparent bg-white"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-6 px-4">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${site.name} home`}>
          <Image src="/logo.png" alt="" width={44} height={44} className="h-11 w-11 rounded-full" priority />
          <span className="leading-none">
            <span className="block font-display text-lg font-semibold text-ink">{site.name}</span>
            <span className="mt-1 block text-xs font-medium text-muted">{site.tagline}</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-3 py-2 font-medium transition-colors duration-300 hover:text-brand ${
                    active ? "text-brand" : "text-ink-2"
                  }`}
                >
                  {label}
                  {active && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-brand" aria-hidden />}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <a href={telHref} className="flex items-center gap-2 text-sm font-semibold text-ink-2 hover:text-brand">
            <Phone />
            {site.phone}
          </a>
          <Link href="/franchise#enquire" className="btn btn-primary btn-sm">
            Enquire now
          </Link>
        </div>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-sand lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-cream px-4 pb-8 lg:hidden">
          <ul className="divide-y divide-line">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === href ? "page" : undefined}
                  className={`flex items-center justify-between py-4 font-display text-2xl font-semibold ${
                    pathname === href ? "text-brand" : "text-ink"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <Link href="/franchise#enquire" onClick={() => setOpen(false)} className="btn btn-primary w-full">
              Enquire now
            </Link>
            <a href={telHref} className="btn btn-ghost w-full">
              <Phone />
              {site.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
