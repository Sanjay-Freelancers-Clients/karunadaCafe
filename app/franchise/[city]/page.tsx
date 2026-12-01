import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LazyEnquiryForm from "@/components/LazyEnquiryForm";
import { Heading, PageHeader } from "@/components/Heading";
import { ArrowRight } from "@/components/Icons";
import PlanCard from "@/components/PlanCard";
import { cityPages, mapsHref } from "@/content/outlets";
import { plans } from "@/content/plans";
import { site } from "@/content/site";

// Only cities listed in content/outlets.ts (with enough outlets) exist; anything else is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => cityPages.map((c) => ({ city: c.slug }));

type Props = { params: Promise<{ city: string }> };

const findCity = async (params: Props["params"]) => {
  const { city } = await params;
  return cityPages.find((c) => c.slug === city);
};
const areaList = (areas: string[]) => (areas.length > 1 ? `${areas.slice(0, -1).join(", ")} and ${areas.at(-1)}` : areas[0]);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await findCity(params);
  if (!c) return {};
  return {
    title: `Tea & Coffee Franchise in ${c.city}`,
    description: `Open a Karunaada Cafe in ${c.city}. ${c.outlets.length} outlets already serve ${c.city}. Plans from ₹1,49,000 with branding, equipment, tea powder stock and 5 days of training.`,
  };
}

export default async function CityFranchisePage({ params }: Props) {
  const c = await findCity(params);
  if (!c) notFound();

  const { city, outlets } = c;
  const prices = plans.map((p) => `${p.name.replace(" Plan", "")} ${p.priceFull}`).join(", ");
  const faqs = [
    {
      q: `Is there a Karunaada Cafe in ${city}?`,
      a: `Yes. We have ${outlets.length} outlets in ${city}, in ${areaList(outlets.map((o) => o.area))}.`,
    },
    {
      q: `How much does it cost to open a Karunaada Cafe in ${city}?`,
      a: `There are three plans: ${prices}. Transport is extra on Classic and Classic Plus, and electrical work is extra on Classic Plus. Platinum includes both.`,
    },
    {
      q: `Can I open an outlet in ${city}?`,
      a: `Tell us your preferred area in the enquiry form. Our franchise team confirms territory availability when they call you back.`,
    },
    {
      q: "Do I need experience in tea or coffee?",
      a: "No. Every plan includes 5 days of hands-on training for 2 members, covering brewing standards, operations and customer service.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Franchise", item: `${site.url}/franchise` },
          { "@type": "ListItem", position: 3, name: city, item: `${site.url}/franchise/${c.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        title={`Open a Karunaada Cafe in ${city}`}
        intro={`${outlets.length} Karunaada Cafe outlets already serve ${city}. Choose a plan from ₹1.49 Lakh with branding, equipment, tea powder stock and training included.`}
      >
        <a href="#enquire" className="btn btn-accent mt-8">
          Enquire about {city}
          <ArrowRight />
        </a>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
        <Heading title={`Our outlets in ${city}`} intro="Visit one to see the counter, the menu and how it runs." />
        <ul className="mt-10 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {outlets.map((o, i) => (
            <li key={i} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
              <span className="font-semibold text-ink">{o.area}</span>
              <a href={mapsHref(o)} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-brand hover:underline">
                Directions
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
          <Heading title="Franchise plans" intro="The same three plans apply in every city." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </div>
          <p className="mt-8">
            <Link href="/franchise" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
              Compare everything included
            </Link>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 lg:py-20">
        <Heading title={`Questions about opening in ${city}`} />
        <div className="mt-10 divide-y divide-line border-y border-line">
          {faqs.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-xl text-brand transition-transform group-open:rotate-45 motion-reduce:transition-none">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-ink-2">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="enquire" className="bg-sand">
        <div className="mx-auto max-w-3xl px-4 py-16 lg:py-20">
          <Heading title={`Start your Karunaada Cafe in ${city}`} intro="Our franchise team will call you back with territory and investment details." />
          <div className="mt-10 rounded-2xl bg-white p-6 sm:p-8">
            <LazyEnquiryForm defaultCity={city} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-2xl font-semibold text-ink">Karunaada Cafe franchise in other cities</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {cityPages
            .filter((x) => x.slug !== c.slug)
            .map((x) => (
              <li key={x.slug}>
                <Link href={`/franchise/${x.slug}`} className="inline-block rounded-full border border-line px-4 py-2 font-semibold text-ink-2 hover:border-brand">
                  {x.city}
                </Link>
              </li>
            ))}
        </ul>
      </section>
    </>
  );
}
