import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { duration, ease, viewport } from "@/animations";
import { Section, type SectionProps } from "@/components/layout/section";

interface RevealSectionProps extends Omit<SectionProps, "children"> {
  children: ReactNode;
  /** Draw a hairline across the top as the section arrives. */
  rule?: boolean;
}

/** A page section that eases into view as one cinematic beat. */
export function RevealSection({ children, rule = true, ...section }: RevealSectionProps) {
  return (
    <Section {...section}>
      {rule ? (
        <motion.div
          aria-hidden="true"
          className="mb-[calc(var(--section-y)/2)] h-px origin-left bg-border"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={viewport}
          transition={{ duration: duration.cinematic * 1.25, ease: ease.smooth }}
        />
      ) : null}
      <motion.div
        initial={{ opacity: 0, y: 56 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ ...viewport, amount: 0.1 }}
        transition={{ duration: duration.cinematic, ease: ease.cinematic }}
      >
        {children}
      </motion.div>
    </Section>
  );
}
