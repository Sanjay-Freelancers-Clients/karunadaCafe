// Home page questions. Written as direct answers so search and AI answer engines can quote them.
// Everything here comes from the plan, menu and outlet data, so it stays correct when those change.
import { menuItemCount, menuSections } from "./menu";
import { cityPages } from "./outlets";
import { faqs, plans } from "./plans";
import { site } from "./site";

const price = (name: string) => {
  const item = menuSections.flatMap((s) => s.items).find((i) => i.name === name)!;
  return item.large ? `₹${item.price} (₹${item.large} large)` : `₹${item.price}`;
};
const cities = cityPages.slice(0, 5).map((c) => c.city);
const planList = plans.map((p) => `${p.name} at ${p.priceFull}`).join(", ");

export const homeFaqs: { q: string; a: string }[] = [
  {
    q: "What is Karunaada Cafe?",
    a: "Karunaada Cafe is a tea and filter coffee cafe brand from Karnataka that also offers franchises, with branding, equipment, tea powder stock and training.",
  },
  {
    q: "How much does a Karunaada Cafe franchise cost?",
    a: `There are three franchise plans: ${planList}. Transport is extra on Classic and Classic Plus, and electrical work is extra on Classic Plus. Platinum includes both.`,
  },
  faqs.find((f) => f.q === "What is included in the franchise?")!,
  faqs.find((f) => f.q === "Do I need food & beverage experience?")!,
  {
    q: "What does tea and coffee cost at Karunaada Cafe?",
    a: `Karunaada Special Tea is ${price("Karunaada Special Tea")} and Filter Coffee is ${price("Filter Coffee")}. The menu has ${menuItemCount} items, including cold drinks, mocktails and snacks.`,
  },
  {
    q: "Where are Karunaada Cafe outlets?",
    a: `Outlets are across Karnataka, with the most in ${cities.slice(0, -1).join(", ")} and ${cities.at(-1)}. Every outlet is listed on the outlets page.`,
  },
  {
    q: "How do I enquire about a franchise?",
    a: `Fill in the enquiry form on this website, call or WhatsApp ${site.phone}, or email ${site.email}.`,
  },
];

/** schema.org FAQPage for a list of questions. */
export const faqPageSchema = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
