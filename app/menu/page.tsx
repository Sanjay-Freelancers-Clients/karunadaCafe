import type { Metadata } from "next";
import MenuCard from "@/components/MenuCard";
import SectionTag from "@/components/SectionTag";
import KasutiDivider from "@/components/KasutiDivider";
import { menuSections } from "@/content/menu";

export const metadata: Metadata = {
  title: "Menu",
  description: "Tea, filter coffee, and Karnataka classics — from ₹10 chai to special blends.",
};

export default function MenuPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-gold via-gold-2 to-sand px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <SectionTag kannada="ಮೆನು" english="Our menu" />
          <h1 className="mt-3 font-display text-4xl font-extrabold text-ink sm:text-5xl">
            Culture in every cup
          </h1>
          <p className="mt-3 max-w-xl text-lg text-ink-2">
            Authentic chai, jaggery tea, and filter coffee — priced for every neighbourhood.
          </p>
        </div>
      </section>
      <KasutiDivider />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-2">
          {menuSections.map((section) => (
            <MenuCard key={section.title} section={section} />
          ))}
        </div>
      </section>
    </>
  );
}
