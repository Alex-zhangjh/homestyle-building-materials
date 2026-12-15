import { brand } from "@/data/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 64 64" className="size-8 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="8" className="fill-primary" />
        <path
          d="M20 50V18a12 12 0 0 1 24 0v32M32 8v42M20 30h24M14 50h36"
          fill="none"
          strokeWidth="4"
          className="stroke-bronze-soft"
        />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-2xl tracking-wide">{brand.name}</span>
        <span className="mt-0.5 block text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
          Building Materials
        </span>
      </span>
    </span>
  );
}
