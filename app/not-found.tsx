import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:py-32">
        <p className="font-display text-6xl font-bold text-gold sm:text-8xl">404</p>
        <h1 className="mt-6 font-display text-3xl font-semibold sm:text-5xl">This page isn&apos;t on the menu</h1>
        <p className="mt-4 max-w-xl text-lg text-white/75">
          The link may be old or mistyped. Head back home, or see the franchise plans.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-accent">
            Back to home
          </Link>
          <Link href="/franchise" className="btn btn-ghost-light">
            Franchise plans
          </Link>
        </div>
      </div>
    </section>
  );
}
