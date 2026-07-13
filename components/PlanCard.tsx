import Link from "next/link";
import type { Plan } from "@/content/plans";
import FlagBar from "./FlagBar";

export default function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={`relative flex flex-col rounded-2xl border-2 p-7 shadow-sm ${
        plan.featured ? "border-red bg-ink text-cream" : "border-sand bg-cream text-ink"
      }`}
    >
      {plan.featured && (
        <p className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-red px-4 py-1 text-xs font-bold uppercase tracking-widest text-cream">
          Most Popular
        </p>
      )}
      <FlagBar className="h-2 w-10 rounded-sm" />
      <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-muted">{plan.kind}</p>
      <h3 className={`font-display text-2xl font-extrabold ${plan.featured ? "text-gold" : "text-ink"}`}>
        {plan.name}
      </h3>
      <p lang="kn" className={`text-sm ${plan.featured ? "text-sand/80" : "text-muted"}`}>{plan.nameKannada}</p>
      <p className={`mt-4 font-display text-4xl font-extrabold ${plan.featured ? "text-cream" : "text-red"}`}>
        {plan.price}
      </p>
      <p className={`text-sm ${plan.featured ? "text-sand/80" : "text-muted"}`}>{plan.area}</p>
      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden />
            {f}
          </li>
        ))}
      </ul>
      <Link href="/franchise#enquire" className={`btn mt-6 ${plan.featured ? "btn-gold" : "btn-red"}`}>
        Enquire About {plan.kind}
      </Link>
    </article>
  );
}
