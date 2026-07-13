import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";
import SectionTag from "@/components/SectionTag";
import KasutiDivider from "@/components/KasutiDivider";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Outlets, reels, and moments from Karunaada Cafe across Karnataka.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-gold via-gold-2 to-sand px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <SectionTag kannada="ಗ್ಯಾಲರಿ" english="Gallery" />
          <h1 className="mt-3 font-display text-4xl font-extrabold text-ink sm:text-5xl">
            See the brand live
          </h1>
          <p className="mt-3 max-w-xl text-lg text-ink-2">
            Outlets, pours, and festival energy — follow{" "}
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="font-bold text-red underline">
              @karunaada_cafe_
            </a>{" "}
            for more.
          </p>
        </div>
      </section>
      <KasutiDivider />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <GalleryGrid />
      </section>
    </>
  );
}
