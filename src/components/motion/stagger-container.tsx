import { motion, type Variants } from "framer-motion";
import { useMemo, type ReactNode } from "react";

import { fadeUp, stagger, staggerChildren, viewport } from "@/animations";

type ContainerTag = "div" | "ul" | "ol" | "section" | "nav";
type ItemTag = "div" | "li" | "article" | "span" | "p";

interface StaggerContainerProps {
  children: ReactNode;
  as?: ContainerTag;
  className?: string;
  interval?: number;
  delay?: number;
  /** "view" plays when scrolled into view, "mount" as soon as it renders. */
  trigger?: "view" | "mount";
}

/** Plays every StaggerItem inside it one after another. */
export function StaggerContainer({
  children,
  as = "div",
  className,
  interval = stagger.base,
  delay = 0,
  trigger = "view",
}: StaggerContainerProps) {
  const Comp = motion[as] as typeof motion.div;
  const variants = useMemo(() => staggerChildren(interval, delay), [interval, delay]);

  return (
    <Comp
      className={className}
      variants={variants}
      initial="hidden"
      {...(trigger === "mount"
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: { ...viewport, amount: 0.15 } })}
    >
      {children}
    </Comp>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  as?: ItemTag;
  className?: string;
  variants?: Variants;
}

export function StaggerItem({ children, as = "div", className, variants = fadeUp }: StaggerItemProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp className={className} variants={variants}>
      {children}
    </Comp>
  );
}
