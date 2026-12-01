import type { Metadata } from "next";
import PlanCard from "@/components/PlanCard";
import LazyEnquiryForm from "@/components/LazyEnquiryForm";
import { Heading, PageHeader } from "@/components/Heading";
import { ArrowRight } from "@/components/Icons";
import Link from "next/link";
import { cityPages } from "@/content/outlets";
import { faqs, plans } from "@/content/plans";

export const metadata: Metadata = {
  title: "Franchise",
  description:
    "Karunaada Cafe franchise cost, plans and FAQs. Classic Plan at ₹1,49,000, Classic Plus Plan at ₹3,60,000 or Platinum Plan at ₹5,40,000, with branding, interiors, equipment, stock and training included.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const steps = [
  ["Enquire", "Share your city, budget and preferred plan."],
  ["Discuss", "Our team calls you with territory and investment details."],
  ["Set up", "Site approval, interiors, equipment and staff training."],
  ["Launch", "Open with launch marketing and ongoing supply support."],
];

const comparison: [string, string, string, string][] = [
  ["Investment", "₹1,49,000", "₹3,60,000", "₹5,40,000"],
  ["Setup", "Starter setup", "Modern setup", "Premium setup"],
  ["Space", "Shop setup plan provided", "10×10 ft UPVC interior", "Up to 100 sq ft, UPVC interior (7-yr warranty)"],
  ["Tea powder kit", "9 varieties (₹40K business return)", "9 varieties + mocktails (₹60K returns)", "9 varieties (₹60K business return)"],
  ["Coffee", "—", "—", "5 kg coffee powder + filter machine"],
  ["Signage", "3D name board (3×8)", "3D name board, ACP menu, 3D logo, pole board", "3D name board, pole board, scrolling LED, 3D logo, LED grand menu"],
  ["Main counter", "—", "6 ft stainless steel tea counter", "6–7 ft wooden counter with cash box (25-yr warranty)"],
  ["Appliances", "Brass kettle (6 L) & mini burner", "Induction stove, brass kettle & burner", "Double-door fridge, mixer grinder, electric stove, 2 CCTV cameras"],
  ["Training", "5 days for 2 members + 2 T-shirts", "5 days for 2 members + 4 T-shirts", "5 days for 2 members + 4 T-shirts"],
  ["Electrical work", "—", "Extra", "Included"],
  ["Transport", "Extra", "Extra", "One-time transport included"],
  ["Agreement", "5 years", "5 years + govt certified certificate", "5 years + govt certified certificate"],
];

export default function FranchisePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHeader
        title="Own a Karunaada Cafe"
        intro="Classic at ₹1.49 Lakh, Classic Plus at ₹3.6 Lakh or Platinum at ₹5.4 Lakh. Branding, equipment, tea powder stock and training are included."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#enquire" className="btn btn-accent">
            Send an enquiry
            <ArrowRight />
          </a>
        </div>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
        <Heading title="From enquiry to opening day" />
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, body], i) => (
            <li key={title} className="border-t-2 border-brand pt-6">
              <span className="font-display text-4xl font-semibold text-brand">{i + 1}</span>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-ink-2">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
          <Heading title="Choose your plan" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </div>

          <h3 className="mt-20 font-display text-2xl font-semibold text-ink">Everything included</h3>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className="rounded-2xl border border-line bg-white p-6 sm:p-8">
                <p className="font-display text-xl font-semibold text-brand">
                  {p.name} <span className="text-ink-2">· {p.priceFull}</span>
                </p>
                {p.groups.map((g) => (
                  <div key={g.title} className="mt-6">
                    <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-2">{g.title}</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-2">
                      {g.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                {p.note && <p className="mt-6 text-sm font-semibold text-ink">Note: {p.note}</p>}
              </div>
            ))}
          </div>

          <h3 className="mt-20 font-display text-2xl font-semibold text-ink">Compare the plans</h3>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="px-6 py-4"><span className="sr-only">Feature</span></th>
                  {plans.map((p) => (
                    <th key={p.name} scope="col" className="px-6 py-4 font-display text-lg font-semibold text-brand">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map(([label, ...cells]) => (
                  <tr key={label} className="border-t border-line first:border-t-0">
                    <th scope="row" className="px-6 py-4 font-semibold text-ink">{label}</th>
                    {cells.map((c, i) => (
                      <td key={i} className="px-6 py-4 text-ink-2">{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
        <Heading title="Where we already serve" intro="See the outlets and plan details for your city." />
        <ul className="mt-8 flex flex-wrap gap-3">
          {cityPages.map((c) => (
            <li key={c.slug}>
              <Link href={`/franchise/${c.slug}`} className="inline-block rounded-full border border-line px-4 py-2 font-semibold text-ink-2 hover:border-brand">
                {c.city} <span className="text-muted">({c.outlets.length})</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 lg:py-20">
        <Heading title="Common questions" />
        <div className="mt-10 divide-y divide-line border-y border-line">
          {faqs.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-xl text-brand transition-transform group-open:rotate-45 motion-reduce:transition-none">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="enquire" className="bg-sand">
        <div className="mx-auto max-w-3xl px-4 py-16 lg:py-20">
          <Heading
            title="Tell us about your plans"
            intro="Our franchise team will call you back with territory and investment details."
          />
          <div className="mt-10 rounded-2xl bg-white p-6 sm:p-8">
            <LazyEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
