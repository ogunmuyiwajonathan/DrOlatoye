import { motion, useReducedMotion } from "framer-motion";

import { fadeUp, fadeIn, slideFromLeft, slideFromRight, scaleFade, slideUp, fadeUpItem, staggerContainer } from "./variants";

export function AnimatedSection({ variant = "fadeUp", className = "", children, ...props }) {
  const prefersReducedMotion = useReducedMotion();
  const motionProps = prefersReducedMotion
    ? { initial: "visible", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.2 } };

  const variants = { fadeUp, fadeIn, slideLeft: slideFromLeft, slideRight: slideFromRight, scaleFade, slideUp };
  const selectedVariant = variants[variant] || fadeUp;

  return (
    <motion.section className={className} variants={selectedVariant} {...motionProps} {...props}>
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
