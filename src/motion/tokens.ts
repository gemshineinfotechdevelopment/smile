import type { Transition, Variants } from 'motion/react';

/**
 * Calm, restorative deceleration curve suited for Smile Wellness Center.
 * Zero overshoot or bounce.
 */
export const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Crisp curve for tactile micro-interactions (buttons, tabs, pills, arrows).
 */
export const EASE_SNAPPY: [number, number, number, number] = [0.25, 1, 0.5, 1];

export const DURATION = {
  micro: 0.18,
  standard: 0.3,
  editorial: 0.52,
  curtain: 0.68,
} as const;

export const TRANSITION_CALM: Transition = {
  duration: DURATION.editorial,
  ease: EASE_CALM,
};

export const TRANSITION_SNAPPY: Transition = {
  duration: DURATION.standard,
  ease: EASE_SNAPPY,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
} as const;

export const STAGGER_CONTAINER: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.04,
    },
  },
};

export const STAGGER_ITEM: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.editorial,
      ease: EASE_CALM,
    },
  },
};
