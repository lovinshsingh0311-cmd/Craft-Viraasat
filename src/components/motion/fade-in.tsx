import { motion } from "framer-motion";
import { useMemo, type ReactNode } from "react";

import { slideIn, viewport, type Direction } from "@/animations";

type Tag = "div" | "section" | "article" | "header" | "footer" | "li" | "p" | "span" | "figure";

interface FadeInProps {
  children: ReactNode;
  as?: Tag;
  className?: string;
  direction?: Direction;
  delay?: number;
  distance?: number;
  duration?: number;
  /** Replay every time the element re-enters the viewport. */
  repeat?: boolean;
}

/** Fades its content in (optionally travelling from one side) when scrolled into view. */
export function FadeIn({
  children,
  as = "div",
  className,
  direction = "up",
  delay = 0,
  distance = 40,
  duration,
  repeat = false,
}: FadeInProps) {
  const Comp = motion[as] as typeof motion.div;
  const variants = useMemo(
    () => slideIn(direction, { delay, distance, ...(duration ? { duration } : {}) }),
    [direction, delay, distance, duration],
  );

  return (
    <Comp
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ ...viewport, once: !repeat }}
    >
      {children}
    </Comp>
  );
}
