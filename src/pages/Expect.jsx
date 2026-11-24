import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { EASE } from '../motion';
import { expectations, expectationFaqs, CTA_LABEL } from '../data/content';
import Button from '../components/Button';
import Rule from '../components/Rule';
import Reveal from '../components/Reveal';
import PageHero from '../components/PageHero';

export default function Expect({ onNavigate }) {
  const [openIndex, setOpenIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const toggle = (index) => setOpenIndex((current) => (current === index ? null : index));

  return (
    <div>
      <PageHero boldLine="Clear expectations" italicLine="from the start" />

      <section className="bg-[#FFFFFF] py-20 md:py-28 px-6">
        <div className="mx-auto max-w-6xl divide-y divide-[#D9D9D9] border-y border-[#D9D9D9]">
          {expectations.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: reduceMotion ? 0 : index * 0.1, ease: EASE }}
              className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
            >
              <span className="md:col-span-2 font-serif text-3xl sm:text-4xl font-light text-[#8A8A8A] tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="md:col-span-4 space-y-2">
                <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#0A0A0A]">{item.title}</h2>
              </div>
              <p className="md:col-span-6 text-base text-[#0A0A0A]/80 leading-[1.75] font-normal">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-[#F2F2F2] border-t border-[#D9D9D9] py-20 md:py-28 px-6">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 space-y-6">
            <Rule className="w-12" />
            <Reveal>
              <h2 className="font-serif text-3xl sm:text-4xl leading-[1.12] tracking-tight text-[#0A0A0A]">
                <span className="block font-medium">Common questions</span>
                <span className="block font-light italic text-[#595959] mt-1">answered clearly</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {expectationFaqs.map((faq, index) => {
              const open = openIndex === index;
              return (
                <Reveal
                  key={faq.question}
                  delay={index * 0.08}
                  className="rounded-[6px] bg-[#FFFFFF] border border-[#D9D9D9] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => toggle(index)}
                    className="w-full px-6 sm:px-8 py-6 text-left flex items-center justify-between gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-inset"
                  >
                    <span className="font-serif text-lg sm:text-xl font-medium text-[#0A0A0A]">{faq.question}</span>
                    <motion.span
                      animate={{ rotate: open ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="text-[#0A0A0A] shrink-0 flex items-center justify-center"
                    >
                      <Plus className="w-5 h-5" strokeWidth={1.25} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        key="content"
                        initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={reduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 sm:px-8 pb-7 pt-4 text-base text-[#595959] leading-relaxed font-normal border-t border-[#D9D9D9]">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              );
            })}
            <Reveal delay={0.15} className="pt-8">
              <Button onClick={() => onNavigate('begin')}>{CTA_LABEL}</Button>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
