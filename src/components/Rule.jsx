import { motion, useReducedMotion } from 'motion/react';
import { EASE } from '../motion';

// A thin horizontal rule that draws itself in when scrolled into view.
export default function Rule({ className = 'w-12', center = false, delay = 0, tone = 'dark' }) {
  const reduceMotion = useReducedMotion();
  const color = tone === 'light' ? 'bg-[#FFFFFF]' : 'bg-[#0A0A0A]';

  return (
    <motion.div
      aria-hidden="true"
      initial={reduceMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
      whileInView={reduceMotion ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.75, delay, ease: EASE }}
      className={`h-px ${color} ${center ? 'mx-auto origin-center' : 'origin-left'} ${className}`}
    />
  );
}
