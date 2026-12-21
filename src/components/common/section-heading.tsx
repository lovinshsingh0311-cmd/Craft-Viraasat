import type { ReactNode } from "react";

import { FadeIn, TextReveal } from "@/components/motion";
import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

/** Small uppercase label with a gold rule, used above headings. */
export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p className={cn("type-label flex items-center gap-4 text-gold", className)}>
      <span aria-hidden="true" className="h-px w-10 bg-gold/60" />
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  description?: string;
  /** Words of the title set in the italic gold accent. */
  accentWords?: readonly string[];
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

/** Eyebrow, revealed serif title and supporting copy for a section. */
export function SectionHeading({
  title,
  eyebrow,
  description,
  accentWords,
  align = "left",
  as = "h2",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <header
      className={cn(
        "flex max-w-4xl flex-col gap-6",
        centered && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <FadeIn distance={16}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </FadeIn>
      ) : null}
      <TextReveal
        as={as}
        text={title}
        className="type-heading"
        {...(accentWords ? { accentWords } : {})}
      />
      {description ? (
        <FadeIn delay={0.15} distance={24}>
          <p className={cn("type-lead max-w-2xl text-muted-foreground", centered && "mx-auto")}>
            {description}
          </p>
        </FadeIn>
      ) : null}
    </header>
  );
}
