import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Show only the mark, without the wordmark. */
  markOnly?: boolean;
}

/** The CraftViraasat mark: a woven lozenge, with the serif wordmark. */
export function Logo({ className, markOnly = false }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 48 48" className="size-7 shrink-0 text-gold" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M24 3 45 24 24 45 3 24Z" />
          <path d="M24 13.5 34.5 24 24 34.5 13.5 24Z" />
        </g>
        <circle cx="24" cy="24" r="2.5" fill="currentColor" />
      </svg>
      {markOnly ? null : (
        <span className="font-serif text-[1.45rem] leading-none font-medium tracking-tight">
          Craft<span className="text-gold italic">Viraasat</span>
        </span>
      )}
    </span>
  );
}
