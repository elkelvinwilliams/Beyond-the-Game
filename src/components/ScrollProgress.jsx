import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

// Two-pixel reading-progress bar pinned to the top of the viewport.
export default function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 32, restDelta: 0.001 });

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#FFFFFF] mix-blend-difference origin-left z-[60] pointer-events-none"
      style={{ scaleX }}
    />
  );
}
