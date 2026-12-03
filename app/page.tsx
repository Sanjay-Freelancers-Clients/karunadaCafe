import Link from "next/link";
import Hero from "@/components/Hero";
import StatCounter, { type Stat } from "@/components/StatCounter";
import OutletMap from "@/components/OutletMap";
import MenuBoard from "@/components/MenuBoard";
import PlanCard from "@/components/PlanCard";
import LazyEnquiryForm from "@/components/LazyEnquiryForm";
import { Heading } from "@/components/Heading";
import FaqList from "@/components/FaqList";
import { faqPageSchema, homeFaqs } from "@/content/home-faqs";
import { menuItemCount, menuSections } from "@/content/menu";
import { outlets } from "@/content/outlets";
import { customerReviews, reels } from "@/content/videos";
import VideoTile from "@/components/VideoTile";
import { Instagram } from "@/components/Icons";
import { plans } from "@/content/plans";
import { site, telHref } from "@/content/site";

const stats: Stat[] = [
  { value: 150, suffix: "+", label: "Outlets and growing" },
  { value: 12, prefix: "₹", label: "Chai starts at" },
  { value: menuItemCount, label: "Items on the menu" },
  { value: 3, label: "Franchise plans" },
];

// Every point here is backed by the plan brochures or the menu.
const whyUs = [
  ["Prices people pay every day", "Chai starts at ₹12, so customers come back daily instead of once a month."],
  ["Everything arrives in one kit", "Every plan ships with 9 varieties of Karunaada tea powder, a 3D name board and a brass tea kettle with burner."],
  ["Trained before you open", "Two members of your team get 5 days of hands-on training on brewing, the menu and running the counter."],
  ["Covered by a 5 year agreement", "Each plan comes with a 5 year franchise agreement. Classic Plus and Platinum add a government certified certificate."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      alternateName: "ಕರುನಾಡ ಕೆಫೆ",
      url: site.url,
      logo: `${site.url}/logo.png`,
      slogan: site.tagline,
      description: "Tea and filter coffee cafe franchise. Chai from ₹12. Franchise plans from ₹1,49,000.",
      sameAs: [site.instagram],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: site.phone,
        email: site.email,
        areaServed: "IN",
        availableLanguage: ["English", "Kannada"],
      },
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, publisher: { "@id": `${site.url}/#organization` } },
    faqPageSchema(homeFaqs),
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Hero />

      <section aria-label="By the numbers" className="bg-brand">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <StatCounter stats={stats} />
        </div>
      </section>

      {/* Outlets map */}
      <section id="outlets" className="cv mx-auto max-w-6xl px-4 py-20 lg:py-24">
        <Heading
          title="Find a Karunaada Cafe near you"
          intro={`${outlets.length} outlets across Karnataka and counting. Tap a pin for directions, or filter by city.`}
        />
        <div className="mt-12">
          <OutletMap />
        </div>
      </section>

      {/* Franchise plans */}
      <section id="plans" className="cv bg-sand">
        <div className="mx-auto max-w-6xl px-4 py-20 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading
              title="Three ways to open your own outlet"
              intro="Start with Classic at ₹1.49 Lakh, or go bigger with Classic Plus or Platinum. Every plan includes tea powder stock, branding and training."
            />
            <Link href="/franchise" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
              Compare everything included
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      {/* Menu highlights */}
      <section className="cv mx-auto max-w-6xl px-4 py-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading
            title="From the counter"
            intro="Tea, filter coffee, cold drinks, mocktails and snacks at prices that bring people back every day."
          />
          <Link href="/menu" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
            See the full menu
          </Link>
        </div>
        <div className="mt-12">
          <MenuBoard sections={menuSections.slice(0, 3)} />
        </div>
      </section>

      {/* Reels: edit content/videos.ts */}
      <section className="cv bg-ink">
        <div className="mx-auto max-w-6xl px-4 py-20 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading light title="Hear it from the team" intro="Short videos about starting your own Karunaada Cafe. Tap one to play." />
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              <Instagram />
              {site.instagramHandle}
            </a>
          </div>
          <ul className="no-scrollbar -mx-4 mt-10 flex snap-x gap-4 overflow-x-auto px-4">
            {reels.map((reel, i) => (
              <li key={i} className="w-60 shrink-0 snap-start">
                <VideoTile video={reel} autoplayFirstVisit={i === 0} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Brand line, in the words from the cafe's own brochure */}
      <section className="cv bg-brand text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 lg:py-24">
          <p className="max-w-3xl font-display text-4xl font-semibold text-white sm:text-6xl">
            Tea isn&apos;t just a drink.
            <br />
            It&apos;s an experience.
          </p>
        </div>
      </section>

      {/* Why us */}
      <section className="cv mx-auto max-w-6xl px-4 py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Heading
            title="Built for first time owners"
            intro="We handle the setup, so you can focus on serving your neighbourhood."
          />
          <dl className="divide-y divide-line border-y border-line">
            {whyUs.map(([title, body]) => (
              <div key={title} className="py-6">
                <dt className="font-display text-xl font-semibold text-ink">{title}</dt>
                <dd className="mt-2 text-ink-2">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Customer review videos: edit customerReviews in content/videos.ts */}
      {customerReviews.length > 0 && (
        <section className="cv border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-20 lg:py-24">
            <Heading title="What our customers say" intro="Real reviews from people at our outlets." />
            <ul className="no-scrollbar -mx-4 mt-10 flex snap-x gap-4 overflow-x-auto px-4">
              {customerReviews.map((video, i) => (
                <li key={i} className="w-64 shrink-0 snap-start">
                  <VideoTile video={video} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Questions: edit content/home-faqs.ts */}
      <section className="cv border-t border-line">
        <div className="mx-auto max-w-3xl px-4 py-20 lg:py-24">
          <Heading title="Common questions" />
          <div className="mt-10">
            <FaqList items={homeFaqs} />
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" className="cv bg-sand">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
          <div>
            <Heading
              title="Ready to own a Karunaada Cafe?"
              intro="Tell us a little about your plans. Our franchise team will call you back with territory and investment details."
            />
            <ul className="mt-8 space-y-3 text-ink-2">
              <li>
                <a href={telHref} className="font-semibold text-brand hover:underline">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="font-semibold text-brand hover:underline">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-6 sm:p-8">
            <LazyEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
