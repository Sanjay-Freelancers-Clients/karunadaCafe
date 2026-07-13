import type { Metadata } from "next";
import PlanCard from "@/components/PlanCard";
import EnquiryForm from "@/components/EnquiryForm";
import SectionTag from "@/components/SectionTag";
import KasutiDivider from "@/components/KasutiDivider";
import { faqs, plans } from "@/content/plans";
import { whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Franchise",
  description:
    "Karunaada Cafe franchise cost, plans and FAQs — own a tea franchise in Karnataka. Express kiosk, Cafe, or Grand formats with full setup, training and supply chain.",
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

// TODO: confirm comparison values with client
const comparison: [string, string, string, string][] = [
  ["Format", "Kiosk / takeaway", "Seated cafe", "Premium flagship"],
  ["Space needed", "80–150 sq ft", "200–400 sq ft", "500+ sq ft"],
  ["Investment", "₹X.X Lakh (TODO)", "₹X.X Lakh (TODO)", "₹X.X Lakh (TODO)"],
  ["Seating", "—", "15–25", "40+"],
  ["Menu", "Core tea & coffee", "Full menu + snacks", "Extended + live counter"],
  ["Best for", "High-footfall corners", "Neighbourhood main roads", "Malls & highways"],
];

export default function FranchisePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="bg-gradient-to-b from-gold via-gold-2 to-sand px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <SectionTag kannada="ಫ್ರಾಂಚೈಸಿ" english="Franchise" />
          <h1 className="mt-3 font-display text-4xl font-extrabold text-ink sm:text-5xl">
            Own a Karunaada Cafe
          </h1>
          <p className="mt-3 max-w-xl text-lg text-ink-2">
            Three formats, one culture-first brand. Setup, training, and supply chain included.
          </p>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-red mt-8">
            WhatsApp Franchise Team
          </a>
        </div>
      </section>
      <KasutiDivider />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-3xl font-extrabold text-ink">Choose your plan</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <h2 className="font-display text-3xl font-extrabold text-ink">Compare the plans</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border-2 border-sand">
          <table className="w-full min-w-[640px] border-collapse bg-cream text-left">
            <thead>
              <tr className="bg-ink text-cream">
                <th scope="col" className="px-5 py-3 font-display" aria-label="Feature" />
                <th scope="col" className="px-5 py-3 font-display text-gold">Karunaada Express</th>
                <th scope="col" className="px-5 py-3 font-display text-gold">Karunaada Cafe</th>
                <th scope="col" className="px-5 py-3 font-display text-gold">Karunaada Grand</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([label, ...cells]) => (
                <tr key={label} className="border-t border-sand">
                  <th scope="row" className="px-5 py-3 font-semibold text-ink">{label}</th>
                  {cells.map((c, i) => (
                    <td key={i} className="px-5 py-3 text-ink-2">{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-sand/50 px-4 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionTag kannada="ಪ್ರಶ್ನೆಗಳು" english="FAQ" />
          <h2 className="mt-3 font-display text-3xl font-extrabold text-ink">Common questions</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((item) => (
              <details key={item.q} className="group rounded-2xl border-2 border-sand bg-cream p-5 open:border-gold">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-ink [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden className="text-2xl text-red transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
                </summary>
                <p className="mt-3 text-ink-2">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="enquire" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-14">
        <SectionTag kannada="ವಿಚಾರಣೆ" english="Enquire" />
        <h2 className="mt-3 font-display text-3xl font-extrabold text-ink">Tell us about your interest</h2>
        <p className="mt-2 text-ink-2">We call back within 24 hours with territory and investment details.</p>
        <div className="mt-8">
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
