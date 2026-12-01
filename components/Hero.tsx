import Link from "next/link";
import { preconnect } from "react-dom";
import { whatsappLink } from "@/content/site";
import { heroVideo, resolveVideo } from "@/content/videos";
import HeroVideo from "./HeroVideo";
import { ArrowRight, Check } from "./Icons";

// Falls back to the bundled clip if the hero is an Instagram link that hasn't been synced yet
const hero = resolveVideo(heroVideo, 640) ?? { title: heroVideo.title, src: "/hero-cafe.mp4" };

const proof = ["Chai from ₹12", "Franchise from ₹1.49 Lakh", "End-to-end setup support"];

export default function Hero() {
  preconnect("https://res.cloudinary.com");
  return (
    <section
      className="relative overflow-hidden bg-[radial-gradient(60%_60%_at_85%_20%,rgb(200_150_46/0.22),transparent_70%),radial-gradient(50%_50%_at_0%_100%,rgb(122_62_29/0.10),transparent_70%)]"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24 lg:pt-20">
        <div>
          <p className="hero-in inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1.5 text-sm font-medium text-ink-2">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden />
            Now expanding beyond Karnataka
          </p>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-none text-ink sm:text-6xl">
            Honest chai.
            <br />
            Real filter coffee.
            <br />
            <span className="text-brand-2">A franchise built on both.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-ink-2">
            Karunaada Cafe serves fresh tea and coffee at prices everyone can afford, every single day.
            Partner with a proven brand and open your own outlet with full setup, training and supply
            support.
          </p>

          <div className="hero-in mt-8 flex flex-wrap gap-3">
            <Link href="/#plans" className="btn btn-primary">
              Explore franchise plans
              <ArrowRight />
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Chat on WhatsApp
            </a>
          </div>

          <ul className="hero-in mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-2">
            {proof.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-brand-2" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-xs lg:mr-0">
          <HeroVideo reel={hero} />

          <div className="hero-in absolute -left-6 top-10 rounded-2xl bg-white px-4 py-3 shadow-lg sm:-left-14">
            <p className="font-display text-2xl font-semibold text-brand">₹12</p>
            <p className="text-xs font-medium text-muted">Chai starts at</p>
          </div>
          <div className="hero-in absolute -right-4 bottom-20 rounded-2xl bg-brand px-4 py-3 text-white shadow-lg sm:-right-10">
            <p className="font-display text-2xl font-semibold text-gold">₹1.49L</p>
            <p className="text-xs font-medium text-white/80">Franchise from</p>
          </div>
        </div>
      </div>
    </section>
  );
}
