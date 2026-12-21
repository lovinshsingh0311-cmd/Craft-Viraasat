import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  /** Small label above the title, e.g. "404". */
  eyebrow?: string;
  /** Buttons or links offering a way forward. */
  action?: ReactNode;
  className?: string;
}

/** Shown when a page or list has nothing to display. */
export function EmptyState({ title, description, icon: Icon, eyebrow, action, className }: EmptyStateProps) {
  return (
    <div className={cn("mx-auto flex max-w-xl flex-col items-center gap-6 py-20 text-center", className)}>
      {Icon ? (
        <span className="flex size-16 items-center justify-center rounded-full border border-gold/40 text-gold">
          <Icon className="size-6" strokeWidth={1.25} aria-hidden="true" />
        </span>
      ) : null}
      {eyebrow ? <p className="type-label text-gold">{eyebrow}</p> : null}
      <h2 className="type-heading">{title}</h2>
      {description ? <p className="type-lead text-muted-foreground">{description}</p> : null}
      {action ? <div className="mt-2 flex flex-wrap justify-center gap-3">{action}</div> : null}
    </div>
  );
}
