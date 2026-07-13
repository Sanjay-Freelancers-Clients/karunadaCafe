import Link from "next/link";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import KasutiDivider from "@/components/KasutiDivider";
import SectionTag from "@/components/SectionTag";
import StatCounter from "@/components/StatCounter";
import MenuCard from "@/components/MenuCard";
import PlanCard from "@/components/PlanCard";
import GalleryArt from "@/components/GalleryArt";
import EnquiryForm from "@/components/EnquiryForm";
import { menuSections } from "@/content/menu";
import { plans } from "@/content/plans";
import { galleryItems } from "@/content/gallery";
import { site } from "@/content/site";

const stats = [
  { value: 90, suffix: "+", label: "Outlets & Growing", labelKannada: "ಔಟ್‌ಲೆಟ್‌ಗಳು" },
  { value: 10, prefix: "₹", label: "Chai Starts At", labelKannada: "ಚಹಾ ದಿಂದ" },
  { value: 40, suffix: "+", label: "Menu Items", labelKannada: "ಮೆನು ಐಟಂಗಳು" },
  { value: 100, suffix: "%", label: "Kannada Pride", labelKannada: "ಕನ್ನಡ ಹೆಮ್ಮೆ" },
];

const marqueeItems = [
  "ಕರುನಾಡ ಕೆಫೆ",
  "With Culture & Taste",
  "Chai from ₹10",
  "90+ Outlets",
  "Filter Coffee",
  "Franchise Open",
];

const whyUs = [
  {
    title: "Proven at 90+ Outlets",
    kn: "ಸಾಬೀತಾದ ಮಾದರಿ",
    body: "A repeatable, high-volume model already running across Karnataka — you open with a playbook, not a gamble.",
  },
  {
    title: "₹10 Price Point",
    kn: "ಕೈಗೆಟುಕುವ ಬೆಲೆ",
    body: "Everyone is a customer at ₹10 a cup. Volume, repeat visits, and loyalty premium cafes can't match.",
  },
  {
    title: "Culture Is the Brand",
    kn: "ಸಂಸ್ಕೃತಿಯೇ ಶಕ್ತಿ",
    body: "Kannada-first identity, temple-town motifs, and festival specials make every outlet a neighbourhood landmark.",
  },
  {
    title: "End-to-End Support",
    kn: "ಸಂಪೂರ್ಣ ಬೆಂಬಲ",
    body: "Site selection, interiors, training, supply chain, and marketing — we set you up and stay with you.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: site.name,
      alternateName: site.nameKannada,
      url: site.url,
      slogan: site.tagline,
      sameAs: [site.instagram],
      email: site.email,
      telephone: site.phone,
    },
    {
      "@type": "LocalBusiness",
      name: site.name,
      servesCuisine: "Tea, Coffee",
      priceRange: "₹",
      url: site.url,
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Hero />

      {/* Stats */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTag kannada="ನಮ್ಮ ಸಂಖ್ಯೆಗಳು" english="By the numbers" />
        <h2 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
          Growing with Karnataka
        </h2>
        <div className="mt-10">
          <StatCounter stats={stats} />
        </div>
      </section>

      <Marquee items={marqueeItems} />

      {/* Menu highlights */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionTag kannada="ಮೆನು" english="Menu" />
            <h2 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Favourites from the counter
            </h2>
            <p className="mt-2 max-w-2xl text-muted">
              From ₹10 special tea to jaggery chai and old-style filter coffee — a chai franchise
              menu built for everyday India.
            </p>
          </div>
          <Link href="/menu" className="btn btn-outline">
            Full Menu
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {menuSections.slice(0, 3).map((section) => (
            <MenuCard key={section.title} section={section} />
          ))}
        </div>
      </section>

      {/* Kasuti divider + culture quote band */}
      <KasutiDivider />
      <section className="bg-red text-cream">
        <div className="jali" aria-hidden />
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <p lang="kn" className="font-display text-3xl font-extrabold text-gold sm:text-4xl">
            &ldquo;ಒಂದು ಕಪ್ ಚಹಾದಲ್ಲಿ, ಕರುನಾಡಿನ ಕಥೆ&rdquo;
          </p>
          <p className="mt-4 text-lg text-sand/90">
            &ldquo;In one cup of chai, the story of Karnataka.&rdquo; Every cup carries the warmth
            of Kannada hospitality — turmeric gold, kumkuma red, and recipes passed down through
            generations.
          </p>
          <Link href="/franchise" className="btn btn-gold mt-8">
            Start Your Franchise
          </Link>
        </div>
        <div className="jali" aria-hidden />
      </section>
      <KasutiDivider />

      {/* Gallery preview band */}
      <section className="bg-sand/50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTag kannada="ಗ್ಯಾಲರಿ" english="Gallery" />
          <h2 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Life at the cafe
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {galleryItems.slice(0, 5).map((item) => (
              <Link
                key={item.title}
                href="/gallery"
                className="group relative overflow-hidden rounded-2xl border-2 border-sand"
              >
                <GalleryArt
                  name={item.art}
                  className="aspect-square w-full transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-3 pb-2 pt-6 text-sm font-bold text-cream">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/gallery" className="btn btn-red">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTag kannada="ಏಕೆ ಕರುನಾಡ?" english="Why Karunaada" />
        <h2 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
          Why partners choose us
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {whyUs.map((w) => (
            <div key={w.title} className="rounded-2xl border-2 border-sand bg-cream p-6 shadow-sm">
              <h3 className="font-display text-xl font-extrabold text-red">{w.title}</h3>
              <p lang="kn" className="text-sm font-semibold text-muted">{w.kn}</p>
              <p className="mt-2 text-ink-2">{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Franchise plans */}
      <section className="bg-sand/50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTag kannada="ಫ್ರಾಂಚೈಸಿ" english="Franchise plans" />
          <h2 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Own a coffee franchise under 10 lakhs
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Three formats, one proven brand. Compare Karunaada Cafe franchise cost and pick the
            size that fits your city — a tea franchise in Karnataka built for first-time owners.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <KasutiDivider />
      <section id="enquire" className="bg-ink">
        <div className="mx-auto max-w-3xl px-4 py-16">
          <SectionTag kannada="ಸಂಪರ್ಕಿಸಿ" english="Start your journey" />
          <h2 className="mt-3 font-display text-3xl font-extrabold text-cream sm:text-4xl">
            Ready to own a Karunaada Cafe?
          </h2>
          <p className="mt-2 text-sand/80">
            Tell us your city and preferred format — our franchise team replies within 24 hours.
          </p>
          <div className="mt-8 rounded-2xl bg-cream p-6 sm:p-8">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
