/** Shared motion tokens: every animation in the app takes its timing from here. */
export type Bezier = [number, number, number, number];

export const ease = {
  /** Long, soft landing. The default for reveals. */
  cinematic: [0.22, 1, 0.36, 1] as Bezier,
  /** Symmetric in-out for transitions between states. */
  smooth: [0.65, 0, 0.35, 1] as Bezier,
  /** Quick, light response for hovers. */
  soft: [0.33, 1, 0.68, 1] as Bezier,
} as const;

export const duration = {
  fast: 0.3,
  base: 0.6,
  slow: 0.9,
  cinematic: 1.2,
} as const;

export const stagger = {
  tight: 0.05,
  base: 0.1,
  loose: 0.16,
} as const;

/** Default whileInView trigger: play once, when a quarter of the element shows. */
export const viewport = { once: true, amount: 0.25 } as const;

/** Choreography for the opening exhibition; the zoom settles rather than looping. */
export const heroMotion = {
  brand: 0,
  eyebrow: 0.2,
  headline: 0.4,
  description: 1.05,
  primary: 1.3,
  secondary: 1.5,
  cue: 1.8,
  zoomDuration: 18,
  zoomStart: 1.1,
  zoomEnd: 1.02,
  travel: 5,
} as const;

export const exhibitionMotion = {
  revealTravel: 32,
  revealScale: 0.97,
  standardParallax: 2,
  featuredParallax: 5,
} as const;

export const passportMotion = {
  stageMs: 1200,
  scanSeconds: 1.2,
  tiltDegrees: 3,
  perspective: 1200,
  revealTravel: 18,
} as const;

export const cursorMotion = {
  spring: { stiffness: 320, damping: 30, mass: 0.4 },
};
