import type { Transition, Variants } from "framer-motion";

export const easeOutQuint = [0.25, 0.46, 0.45, 0.94] as const;

export const standardTransition: Transition = {
  duration: 0.4,
  ease: easeOutQuint,
};

export const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: standardTransition,
} as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: standardTransition },
};

export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};
