import Link from "next/link";
import type { Plan } from "@/content/plans";
import { Check } from "./Icons";

export default function PlanCard({ plan }: { plan: Plan }) {
  const f = plan.featured;
  return (
    <article className={`flex h-full flex-col rounded-2xl p-8 ${f ? "bg-ink text-white" : "bg-white text-ink"}`}>
      <h3 className="font-display text-2xl font-semibold">{plan.name}</h3>
      <p className={`text-sm ${f ? "text-white/70" : "text-muted"}`}>{plan.kind}</p>
      <p className={`mt-6 font-display text-5xl font-semibold ${f ? "text-gold" : "text-brand"}`}>{plan.price}</p>
      <p className={`mt-2 text-sm ${f ? "text-white/70" : "text-muted"}`}>
        {plan.priceFull}. Space: {plan.area}
      </p>

      <ul className={`mt-6 flex-1 space-y-3 border-t pt-6 ${f ? "border-white/15" : "border-line"}`}>
        {plan.highlights.map((feat) => (
          <li key={feat} className="flex gap-3">
            <Check className={`mt-1 h-4 w-4 shrink-0 ${f ? "text-gold" : "text-brand-2"}`} />
            {feat}
          </li>
        ))}
      </ul>
      {plan.note && <p className={`mt-4 text-xs ${f ? "text-white/70" : "text-muted"}`}>Note: {plan.note}</p>}

      <Link href="/franchise#enquire" className={`btn mt-8 w-full ${f ? "btn-accent" : "btn-primary"}`}>
        Enquire about {plan.name.replace(" Plan", "")}
      </Link>
    </article>
  );
}
