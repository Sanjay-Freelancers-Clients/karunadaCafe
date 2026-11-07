type Props = { title: string; intro?: React.ReactNode; light?: boolean };

export function Heading({ title, intro, light }: Props) {
  return (
    <div className="max-w-2xl">
      <h2 className={`font-display text-3xl font-semibold sm:text-5xl ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lg ${light ? "text-white/75" : "text-ink-2"}`}>{intro}</p>}
    </div>
  );
}

/** Top band for inner pages */
export function PageHeader({ title, intro, children }: Props & { children?: React.ReactNode }) {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <h1 className="max-w-3xl font-display text-5xl font-semibold sm:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-white/75">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
