import type { Variants, Transition } from 'framer-motion';

export const STANDARD_EASE: [number, number, number, number] = [0.2, 0, 0, 1];
export const DECELERATE_EASE: [number, number, number, number] = [0.05, 0.7, 0.1, 1];
export const SPRING_EASE: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

// Kept for backward import compatibility
export const EXECUTIVE_EASE: [number, number, number, number] = STANDARD_EASE;

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.08,
} as const;

export const springTabTransition: Transition = {
  duration: 0.34,
  ease: SPRING_EASE,
};

export const tactileSpring: Transition = {
  duration: 0.32,
  ease: SPRING_EASE,
};

export const sectionContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.03,
    },
  },
};

export const fadeUpItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: DECELERATE_EASE,
    },
  },
};

export const fadeSlideLeftVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.45,
      ease: DECELERATE_EASE,
    },
  },
};

export const fadeSlideRightVariants: Variants = {
  hidden: { opacity: 0, x: 16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.45,
      ease: DECELERATE_EASE,
    },
  },
};

export const modalBackdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2, ease: STANDARD_EASE } },
  exit: { opacity: 0, transition: { duration: 0.16, ease: STANDARD_EASE } },
};

export const modalPanelVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.32, ease: SPRING_EASE },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 8,
    transition: { duration: 0.18, ease: STANDARD_EASE },
  },
};
