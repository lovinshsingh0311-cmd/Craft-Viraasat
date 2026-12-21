import { useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

import { pageTransition } from "@/animations";

/**
 * Eases each page in when the route changes. The first page of a visit is
 * shown as-is so the server-rendered content is never hidden.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const first = useRef(true);

  useEffect(() => {
    first.current = false;
  }, []);

  return (
    <motion.div
      key={pathname}
      variants={pageTransition}
      initial={first.current ? false : "hidden"}
      animate="visible"
    >
      {children}
    </motion.div>
  );
}
