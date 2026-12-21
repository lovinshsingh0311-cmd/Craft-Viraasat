import { useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

/**
 * Header behaviour on scroll: `scrolled` once the page has left the top,
 * `hidden` while scrolling down (it returns as soon as the visitor scrolls up).
 */
export function useScrollHeader({ hideAfter = 160, locked = false } = {}) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(current > 24);
    setHidden(!locked && current > previous && current > hideAfter);
  });

  return { scrolled, hidden: hidden && !locked, reveal: () => setHidden(false) };
}
