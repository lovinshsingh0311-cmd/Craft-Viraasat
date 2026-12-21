import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ReactNode, Ref } from "react";
import { duration, ease } from "@/animations";
export function CollectionGrid({ children }: { children: ReactNode }) {
  return (
    <ul aria-label="Products" className="collection-grid">
      <AnimatePresence mode="popLayout">{children}</AnimatePresence>
    </ul>
  );
}
export function CollectionItem({
  children,
  ref,
}: {
  children: ReactNode;
  ref?: Ref<HTMLLIElement>;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.li
      ref={ref}
      layout={!reduced}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: duration.base, ease: ease.cinematic }}
      className="min-w-0"
    >
      {children}
    </motion.li>
  );
}
