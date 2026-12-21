import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useHydrated } from "@tanstack/react-router";
import type { ReactNode, Ref } from "react";

import { duration, ease, exhibitionMotion, stagger, viewport } from "@/animations";

export function ExhibitionGrid({ children }: { children: ReactNode }) {
  return (
    <ul aria-label="Craft collections" className="exhibition-grid mt-10">
      <AnimatePresence mode="popLayout">{children}</AnimatePresence>
    </ul>
  );
}

export function ExhibitionItem({ children, featured, index, ref }: { children: ReactNode; featured: boolean; index: number; ref?: Ref<HTMLLIElement> }) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  const animate = hydrated && !reduce;
  return (
    <motion.li
      ref={ref}
      layout={reduce ? false : "position"}
      initial={{ opacity: 0, y: animate ? exhibitionMotion.revealTravel : 0, scale: animate ? exhibitionMotion.revealScale : 1 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: reduce ? 1 : exhibitionMotion.revealScale, transition: { duration: duration.fast } }}
      viewport={{ ...viewport, amount: 0.1 }}
      transition={{ duration: duration.base, ease: ease.cinematic, delay: index * stagger.tight, layout: { delay: 0, duration: duration.base } }}
      className={featured ? "exhibition-featured" : "exhibition-standard"}
    >
      {children}
    </motion.li>
  );
}