import FlagBar from "./FlagBar";

export default function SectionTag({ kannada, english }: { kannada: string; english: string }) {
  return (
    <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-red">
      <FlagBar className="h-3 w-8 shrink-0" />
      <span lang="kn" className="normal-case tracking-normal">{kannada}</span>
      <span>{english}</span>
    </p>
  );
}
