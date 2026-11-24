import { motion, useReducedMotion } from 'motion/react';
import { EASE } from '../motion';

// Fades and lifts its children into view once, when scrolled to.
export default function Reveal({ children, className = '', delay = 0, duration = 0.7, yOffset = 20 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduceMotion ? 0 : yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
