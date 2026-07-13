import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import SectionTag from "@/components/SectionTag";
import KasutiDivider from "@/components/KasutiDivider";
import { site, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach Karunaada Cafe for franchise enquiries, partnerships, and support.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-gold via-gold-2 to-sand px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <SectionTag kannada="ಸಂಪರ್ಕ" english="Contact" />
          <h1 className="mt-3 font-display text-4xl font-extrabold text-ink sm:text-5xl">
            Let&apos;s talk
          </h1>
          <p className="mt-3 max-w-xl text-lg text-ink-2">
            Franchise enquiries, partnerships, or just a hello — we&apos;re here.
          </p>
        </div>
      </section>
      <KasutiDivider />

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-ink">Reach us</h2>
          {/* TODO: replace with real Google Maps embed once outlet/HQ address is final */}
          <div className="mb-8 flex aspect-video items-center justify-center rounded-2xl border-2 border-dashed border-muted/40 bg-sand text-center">
            <p className="px-6 text-muted">
              <span className="block font-display text-lg font-bold">Map coming soon</span>
              {site.address}
            </p>
          </div>
          <ul className="mt-6 space-y-4 text-ink-2">
            <li>
              <span className="block text-sm font-bold uppercase tracking-wider text-muted">Phone</span>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-lg font-semibold text-red hover:underline">
                {site.phone}
              </a>
            </li>
            <li>
              <span className="block text-sm font-bold uppercase tracking-wider text-muted">Email</span>
              <a href={`mailto:${site.email}`} className="text-lg font-semibold text-red hover:underline">
                {site.email}
              </a>
            </li>
            <li>
              <span className="block text-sm font-bold uppercase tracking-wider text-muted">Address</span>
              <span className="text-lg">{site.address}</span>
            </li>
            <li>
              <span className="block text-sm font-bold uppercase tracking-wider text-muted">Social</span>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-red hover:underline">
                Instagram
              </a>
              {" · "}
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-red hover:underline">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl font-extrabold text-ink">Franchise enquiry</h2>
          <p className="mt-2 text-ink-2">Share your details and we&apos;ll get back within a day.</p>
          <div className="mt-6">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
