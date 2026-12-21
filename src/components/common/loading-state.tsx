import { cn } from "@/lib/utils";

interface LoadingStateProps {
  label?: string;
  /** Fill the viewport (page loads) or sit inside a panel. */
  fullScreen?: boolean;
  className?: string;
}

/** Quiet loading indicator: a gold thread drawn back and forth. */
export function LoadingState({ label = "Loading", fullScreen = false, className }: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center justify-center gap-6 px-6 text-center",
        fullScreen ? "min-h-[70svh]" : "py-20",
        className,
      )}
    >
      <span className="relative block h-px w-40 overflow-hidden bg-border">
        <span className="shimmer absolute inset-0 [background-image:linear-gradient(100deg,transparent_30%,var(--gold)_50%,transparent_70%)]" />
      </span>
      <span className="type-label text-muted-foreground">{label}</span>
    </div>
  );
}
