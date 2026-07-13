export default function FlagBar({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-block overflow-hidden ${className}`} aria-hidden>
      <span className="block h-1/2 bg-gold" />
      <span className="block h-1/2 bg-red" />
    </span>
  );
}
