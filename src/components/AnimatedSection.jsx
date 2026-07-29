import { motion, useReducedMotion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 0.85, 0.32, 1] },
  },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 0.85, 0.32, 1] },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export function AnimatedSection({ className = "", children, ...props }) {
  const prefersReducedMotion = useReducedMotion();
  const motionProps = prefersReducedMotion
    ? { initial: "visible", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.2 } };

  return (
    <motion.section className={className} variants={fadeUp} {...motionProps} {...props}>
      {children}
    </motion.section>
  );
}

export function AnimatedStaggeredGrid({ className = "", children, ...props }) {
  const prefersReducedMotion = useReducedMotion();
  const motionProps = prefersReducedMotion
    ? { initial: "visible", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.25 } };

  return (
    <motion.div className={className} variants={staggerContainer} {...motionProps} {...props}>
      {children}
    </motion.div>
  );
}

export function AnimatedItem({ className = "", children, ...props }) {
  return (
    <motion.div className={className} variants={fadeUpItem} {...props}>
      {children}
    </motion.div>
  );
}
