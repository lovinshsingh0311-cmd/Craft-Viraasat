import { motion, useMotionValue, useSpring } from "framer-motion";
import { cursorMotion, duration, ease } from "@/animations";
import { useEffect, useState } from "react";

const INTERACTIVE =
  "a, button, [role='button'], summary, input, select, textarea, [data-cursor='active']";

/**
 * A soft ring that trails the mouse on desktop. Purely decorative: the native
 * cursor stays visible, it never receives pointer events, and it is not
 * rendered on touch devices or when reduced motion is requested.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, cursorMotion.spring);
  const springY = useSpring(y, cursorMotion.spring);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      const target = event.target;
      setActive(target instanceof Element && target.closest(INTERACTIVE) !== null);
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[70] -mt-[18px] -ml-[18px] size-9 rounded-full border border-gold/70"
      style={{ x: springX, y: springY }}
      animate={{ scale: active ? 1.7 : 1, opacity: visible ? (active ? 0.9 : 0.55) : 0 }}
      transition={{ duration: duration.fast, ease: ease.cinematic }}
    />
  );
}
