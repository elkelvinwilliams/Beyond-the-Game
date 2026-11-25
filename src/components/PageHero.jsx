import { motion, useReducedMotion } from 'motion/react';
import { EASE } from '../motion';
import Rule from './Rule';

// Dark page header with a two-line serif heading and optional subtitle.
export default function PageHero({ boldLine, italicLine, subtitle }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="dark-grain bg-[#0A0A0A] text-[#FFFFFF] pt-32 pb-16 md:pt-40 md:pb-24 px-6 border-b border-[#FFFFFF]/15">
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="max-w-4xl">
          <Rule tone="light" className="w-12 mb-8" />
          <h1 className="font-serif text-4xl sm:text-5xl md:text-[58px] leading-[1.08] tracking-tight text-[#FFFFFF] text-balance">
            <motion.span
              initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="block font-medium"
            >
              {boldLine}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
              className="block font-light italic text-[#FFFFFF]/85 mt-1"
            >
              {italicLine}
            </motion.span>
          </h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: EASE }}
              className="mt-6 text-base sm:text-lg text-[#8A8A8A] max-w-2xl font-normal leading-relaxed"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
