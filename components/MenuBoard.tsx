import type { MenuSection } from "@/content/menu";

/** Styled after the dark ACP menu boards that hang in every outlet. */
export default function MenuBoard({ sections }: { sections: MenuSection[] }) {
  return (
    <div className="grid gap-x-12 gap-y-10 rounded-2xl bg-ink p-8 text-white sm:p-12 md:grid-cols-2 lg:grid-cols-3">
      {sections.map((section) => (
        <section key={section.title}>
          <h3 className="font-display text-2xl font-semibold text-gold">{section.title}</h3>
          {section.note && <p className="mt-1 text-sm text-white/60">{section.note}</p>}
          <ul className="mt-4 space-y-3">
            {section.items.map((item) => (
              <li key={item.name} className="flex items-baseline gap-2">
                <span>{item.name}</span>
                <span className="mx-1 flex-1 border-b border-dashed border-white/20" aria-hidden />
                <span className="font-semibold tabular-nums">₹{item.price}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
