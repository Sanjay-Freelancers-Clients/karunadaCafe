/** Question and answer list. Native <details>, so answers are in the HTML and work without JavaScript. */
export default function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {item.q}
            <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-xl text-brand transition-transform group-open:rotate-45 motion-reduce:transition-none">
              +
            </span>
          </summary>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
