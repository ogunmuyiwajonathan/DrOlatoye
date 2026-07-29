export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 0.85, 0.32, 1] },
  },
};

export const fadeUpItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 0.85, 0.32, 1] },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: [0.22, 0.85, 0.32, 1] },
  },
};

export const slideFromLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 0.85, 0.32, 1] },
  },
};

export const slideFromRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 0.85, 0.32, 1] },
  },
};

export const slideLeftSoft = {
  hidden: { opacity: 0, x: -20, y: 12 },
  visible: {
    opacity: 1, x: 0, y: 0,
    transition: { duration: 0.5, ease: [0.22, 0.85, 0.32, 1] },
  },
};

export const slideRightSoft = {
  hidden: { opacity: 0, x: 20, y: 12 },
  visible: {
    opacity: 1, x: 0, y: 0,
    transition: { duration: 0.5, ease: [0.22, 0.85, 0.32, 1] },
  },
};

export const scaleFade = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 0.85, 0.32, 1] },
  },
};

export const slideUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 0.85, 0.32, 1] },
  },
};
