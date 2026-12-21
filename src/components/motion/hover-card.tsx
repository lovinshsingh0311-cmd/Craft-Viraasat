import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { hoverLift } from "@/animations";
import { cn } from "@/lib/utils";

interface HoverCardProps {
  children: ReactNode;
  as?: "div" | "article" | "li";
  className?: string;
}

/**
 * Lifts its content on hover and settles on press. Adds the `group` class so
 * children can react with group-hover utilities (image zoom, rule draw).
 */
export function HoverCard({ children, as = "div", className }: HoverCardProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={cn("group will-change-transform", className)}
      variants={hoverLift}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
    >
      {children}
    </Comp>
  );
}
