import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * RotatingText — adapted from ReactBits
 * Splits text by "lines" delimiter (\n) and rotates through groups.
 * Each "frame" shows one group of lines stacked vertically.
 */
export default function RotatingText({
  texts = [],
  splitBy = 'lines',
  rotationInterval = 3000,
  staggerDuration = 0.02,
  staggerFrom = 'first',
  loop = true,
  auto = true,
  className = '',
  textClassName = '',
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Group texts into frames (each text = one frame, split by newlines internally)
  const frames = useMemo(() => {
    if (splitBy === 'lines') {
      return texts.map((t) => t.split('\n').filter(Boolean));
    }
    return texts.map((t) => [t]);
  }, [texts, splitBy]);

  const totalFrames = frames.length;

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => {
      const next = prev + 1;
      if (next >= totalFrames) {
        return loop ? 0 : prev;
      }
      return next;
    });
  }, [totalFrames, loop]);

  // Auto-rotate
  useEffect(() => {
    if (!auto) return;
    const timer = setInterval(goNext, rotationInterval);
    return () => clearInterval(timer);
  }, [auto, goNext, rotationInterval]);

  const currentLines = frames[currentIndex] || [];

  // Stagger children animation
  const getStaggerChildren = (count) => {
    const isReverse = staggerFrom === 'last';
    return {
      transition: {
        staggerChildren: staggerDuration,
        delayChildren: isReverse ? (count - 1) * staggerDuration : 0,
      },
    };
  };

  const getStaggerItem = (count, i) => {
    const isReverse = staggerFrom === 'last';
    const delay = isReverse ? (count - 1 - i) * staggerDuration : i * staggerDuration;
    return {
      opacity: 0,
      filter: 'blur(4px)',
      y: 8,
      transition: {
        opacity: { duration: 0.3, delay },
        filter: { duration: 0.3, delay },
        y: { duration: 0.3, delay, type: 'spring', stiffness: 300, damping: 24 },
      },
    };
  };

  const getStaggerExit = () => ({
    opacity: 0,
    filter: 'blur(4px)',
    y: -8,
    transition: { duration: 0.2 },
  });

  return (
    <span className={`inline-flex flex-col items-start ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={currentIndex}
          className="inline-flex flex-col items-start"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={getStaggerChildren(currentLines.length)}
        >
          {currentLines.map((line, i) => (
            <motion.span
              key={`${currentIndex}-${i}`}
              className={`block ${textClassName}`}
              variants={{
                hidden: getStaggerItem(currentLines.length, i),
                visible: {
                  opacity: 1,
                  filter: 'blur(0px)',
                  y: 0,
                  transition: {
                    opacity: { duration: 0.3 },
                    filter: { duration: 0.3 },
                    y: { duration: 0.3, type: 'spring', stiffness: 300, damping: 24 },
                  },
                },
                exit: getStaggerExit(),
              }}
            >
              {line}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
