import type { Metadata } from "next";
import Link from "next/link";
import MenuBoard from "@/components/MenuBoard";
import { PageHeader } from "@/components/Heading";
import { ArrowRight } from "@/components/Icons";
import { menuSections } from "@/content/menu";

export const metadata: Metadata = {
  title: "Menu",
  description: "Tea, jaggery chai, filter coffee, cold drinks, mocktails and snacks. Chai from ₹12.",
};

export default function MenuPage() {
  return (
    <>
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
