import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { duration, ease, passportMotion, passportReveal } from "@/animations";

/** Shared tactile surface, disabled for touch and reduced-motion visitors. */
export function PassportSurface({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  return <div style={{ perspective: passportMotion.perspective }}>
    <motion.article className="passport-surface" variants={passportReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}
      animate={reduced ? { rotateX: 0, rotateY: 0 } : tilt}
      transition={{ duration: duration.fast, ease: ease.soft }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        setTilt({ rotateX: -(event.clientY - rect.top - rect.height / 2) / rect.height * passportMotion.tiltDegrees, rotateY: (event.clientX - rect.left - rect.width / 2) / rect.width * passportMotion.tiltDegrees });
      }} onPointerLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}>
      {children}
    </motion.article>
  </div>;
}

export function PassportExpansion({ open, id, children }: { open: boolean; id: string; children: ReactNode }) {
  return <AnimatePresence initial={false}>{open && <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: duration.base, ease: ease.cinematic }} className="overflow-hidden">{children}</motion.div>}</AnimatePresence>;
}

export function VerifierTransition({ state, children }: { state: string; children: ReactNode }) {
  return <AnimatePresence mode="wait" initial={false}><motion.div key={state} variants={passportReveal} initial="hidden" animate="visible" exit="exit">{children}</motion.div></AnimatePresence>;
}

export function AnalysisScan({ paused }: { paused: boolean }) {
  const reduced = useReducedMotion();
  if (reduced || paused) return null;
  return <motion.div aria-hidden="true" className="analysis-scan" initial={{ top: "0%" }} animate={{ top: "100%" }} transition={{ duration: passportMotion.scanSeconds, repeat: Infinity, repeatType: "reverse", ease: ease.smooth }} />;
}

export function AnalysisRing({ progress }: { progress: number }) {
  return <svg viewBox="0 0 100 100" className="size-20 -rotate-90 text-gold" aria-hidden="true">
    <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="1" className="opacity-20" />
    <motion.circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" pathLength="1" strokeDasharray="1" initial={{ strokeDashoffset: 1 }} animate={{ strokeDashoffset: 1 - progress / 100 }} transition={{ duration: duration.base, ease: ease.cinematic }} />
  </svg>;
}