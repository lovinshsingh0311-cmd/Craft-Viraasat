import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const tones = {
  default: "bg-background text-foreground",
  surface: "bg-surface text-foreground",
  indigo: "bg-indigo text-indigo-foreground",
  transparent: "",
} as const;

const spacings = {
  default: "section-y",
  compact: "section-y-sm",
  none: "",
} as const;

export interface SectionProps {
  children: ReactNode;
  id?: string;
  tone?: keyof typeof tones;
  spacing?: keyof typeof spacings;
  /** Skip the centred container, for content that runs edge to edge. */
  bleed?: boolean;
  className?: string;
  /** Names the section for assistive technology. */
  label?: string;
}

/** A page section: consistent vertical rhythm, background tone and content width. */
export function Section({
  children,
  id,
  tone = "default",
  spacing = "default",
  bleed = false,
  className,
  label,
}: SectionProps) {
  return (
    <section
      {...(id ? { id } : {})}
      {...(label ? { "aria-label": label } : {})}
      className={cn("relative", tones[tone], spacings[spacing], className)}
    >
      {bleed ? children : <div className="container-page">{children}</div>}
    </section>
  );
}
