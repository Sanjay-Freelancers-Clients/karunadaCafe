import type { Metadata } from "next";
import Link from "next/link";
import MenuBoard from "@/components/MenuBoard";
import { PageHeader } from "@/components/Heading";
import { ArrowRight } from "@/components/Icons";
import { menuSections } from "@/content/menu";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Menu",
  description: "Tea, jaggery chai, filter coffee, cold drinks, mocktails and snacks. Chai from ₹12.",
};

// schema.org Menu: lets search and answer engines read every item and price
const offer = (price: number, name?: string) => ({ "@type": "Offer", price, priceCurrency: "INR", ...(name && { name }) });
const menuJsonLd = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: `${site.name} menu`,
  url: `${site.url}/menu`,
  inLanguage: "en-IN",
  hasMenuSection: menuSections.map((section) => ({
    "@type": "MenuSection",
    name: section.title,
    hasMenuItem: section.items.map((item) => ({
      "@type": "MenuItem",
      name: item.name,
      ...(item.note && { description: item.note }),
      offers: item.large ? [offer(item.price, "Normal"), offer(item.large, "Large")] : offer(item.price),
    })),
  })),
};

export default function MenuPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd) }} />
      <PageHeader
        title="Fresh cups, honest prices"
        intro="Tea, filter coffee, cold drinks, mocktails and snacks, priced for every neighbourhood."
      />
      <section className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
        <MenuBoard sections={menuSections} />
        <div className="mt-14 flex flex-col items-center gap-4 rounded-2xl bg-sand px-6 py-10 text-center">
          <p className="font-display text-2xl font-semibold text-ink">Want to serve this menu in your city?</p>
          <Link href="/franchise#enquire" className="btn btn-primary">
            Enquire about a franchise
            <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
