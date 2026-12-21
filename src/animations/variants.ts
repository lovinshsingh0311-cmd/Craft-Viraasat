import type { Variants } from "framer-motion";

import { duration, ease, stagger, passportMotion } from "./tokens";

export type Direction = "up" | "down" | "left" | "right" | "none";

interface RevealOptions {
  delay?: number;
  distance?: number;
  duration?: number;
}

function offset(direction: Direction, distance: number) {
  switch (direction) {
    case "up":
      return { y: distance };
    case "down":
      return { y: -distance };
    case "left":
      return { x: distance };
    case "right":
      return { x: -distance };
    case "none":
      return {};
  }
}

/** Fade with travel from any side. `slideIn` and `fadeUp` are built on it. */
export function slideIn(direction: Direction = "left", options: RevealOptions = {}): Variants {
  const { delay = 0, distance = 48, duration: time = duration.slow } = options;
  return {
    hidden: { opacity: 0, ...offset(direction, distance) },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: time, delay, ease: ease.cinematic },
    },
  };
}

export const fadeUp: Variants = slideIn("up", { distance: 40 });

export const fadeIn: Variants = slideIn("none");

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.cinematic, ease: ease.cinematic },
  },
};

/** Parent variants: plays its children's "visible" one after another. */
export function staggerChildren(interval: number = stagger.base, delay = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: interval, delayChildren: delay } },
  };
}

/** Word / character reveal: each piece rises out of a masked line. */
export const textReveal = {
  container: (interval: number = stagger.tight, delay = 0): Variants =>
    staggerChildren(interval, delay),
  item: {
    hidden: { y: "110%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: { duration: duration.slow, ease: ease.cinematic },
    },
  } satisfies Variants,
};

/** Hover states for cards: use with initial="rest" whileHover="hover" whileTap="tap". */
export const hoverLift: Variants = {
  rest: { y: 0, transition: { duration: duration.base, ease: ease.cinematic } },
  hover: { y: -8, transition: { duration: duration.base, ease: ease.cinematic } },
  tap: { y: -2, scale: 0.995, transition: { duration: duration.fast, ease: ease.soft } },
};

/** Scroll-linked travel, as a share of the element's own height. */
export const parallax = {
  subtle: 5,
  base: 8,
  strong: 12,
  range: (strength: number): [string, string] => [`-${strength}%`, `${strength}%`],
} as const;

/** Route change: the incoming page settles into place. */
export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: ease.cinematic },
  },
};

export const passportReveal: Variants = {
  hidden: { opacity: 0, scale: 0.96, rotateX: 4, y: passportMotion.revealTravel },
  visible: {
    opacity: 1,
    scale: 1,
    rotateX: 0,
    y: 0,
    transition: { duration: duration.cinematic, ease: ease.cinematic },
  },
  exit: {
    opacity: 0,
    y: -passportMotion.revealTravel,
    transition: { duration: duration.fast, ease: ease.soft },
  },
};
