import type { MenuSection } from "@/content/menu";

export default function MenuCard({ section }: { section: MenuSection }) {
  return (
    <section className="rounded-2xl border-2 border-sand bg-cream p-6 shadow-sm">
      <h3 className="font-display text-2xl font-extrabold text-ink">{section.title}</h3>
      <p lang="kn" className="text-sm font-semibold text-red">{section.titleKannada}</p>
      {section.note && <p className="mt-1 text-sm italic text-muted">{section.note}</p>}
      <ul className="mt-4 space-y-3">
        {section.items.map((item) => (
          <li key={item.name} className="flex items-baseline justify-between gap-2">
            <span>
              <span className="font-semibold text-ink-2">{item.name}</span>
              {item.nameKannada && (
                <span lang="kn" className="block text-xs text-muted">{item.nameKannada}</span>
              )}
            </span>
            <span className="mx-2 flex-1 border-b border-dotted border-muted/50" aria-hidden />
            <span className="font-display font-bold text-red">₹{item.price}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
