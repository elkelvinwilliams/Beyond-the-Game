import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { EASE } from '../motion';
import { programmeStats, journeySteps, CTA_LABEL } from '../data/content';
import Button from '../components/Button';
import Rule from '../components/Rule';
import Reveal from '../components/Reveal';
import PageHero from '../components/PageHero';

const included = [
  {
    number: '01',
    title: 'Private one-to-one sessions',
    description: '12 private sessions over six months, usually around 60 minutes each.',
  },
  {
    number: '02',
    title: 'Introductory conversation',
    description: 'A short, informal introduction to decide together whether the programme fits. No pressure to join.',
  },
  {
    number: '03',
    title: 'Agreed check-ins',
    description: 'Optional brief check-ins between sessions, arranged to suit your schedule.',
  },
  {
    number: '04',
    title: 'Tailored activities',
    description:
      'Optional reflection tools and exercises chosen with you. You can always talk instead, or decline any activity.',
  },
  {
    number: '05',
    title: 'Midpoint review',
    description: 'Halfway through, we review what is useful and adjust your goals and format together.',
  },
  {
    number: '06',
    title: 'Your next-chapter plan',
    description: 'A closing review with a 90-day action plan and an optional 12-month direction.',
  },
  {
    number: '07',
    title: 'Optional Christian spiritual mentoring',
    description: 'A separate service, available only if you request it, with its own consent and boundaries.',
  },
];

export default function Programme({ onNavigate }) {
  const reduceMotion = useReducedMotion();
  const journeyRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: journeyRef, offset: ['start 75%', 'end 65%'] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div>
      <PageHero boldLine="Six months." italicLine="Your priorities." />

      {/* Stats */}
      <section className="bg-[#FFFFFF] py-20 md:py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D9D9D9] border border-[#D9D9D9] rounded-[6px] overflow-hidden">
            {programmeStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: reduceMotion ? 0 : index * 0.08, ease: EASE }}
                className="bg-[#FFFFFF] p-8 flex flex-col justify-between space-y-6"
              >
                <Rule className="w-8" delay={index * 0.06} />
                <div>
                  <p className="font-serif text-5xl font-light text-[#0A0A0A] tabular-nums tracking-tight">{stat.value}</p>
                  <p className="mt-2 text-sm text-[#595959] font-normal">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <Reveal delay={0.12}>
            <p className="mt-10 text-base sm:text-lg text-[#595959] font-normal max-w-2xl">
              The topics and pace are flexible. Your priorities guide the programme.
            </p>
          </Reveal>
        </div>
      </section>

      {/* What's included */}
      <section id="whats-included" className="bg-[#F2F2F2] border-y border-[#D9D9D9] py-20 md:py-28 px-6 scroll-mt-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7 space-y-5">
              <Rule className="w-12" />
              <Reveal>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] leading-[1.12] tracking-tight text-[#0A0A0A] text-balance">
                  <span className="block font-medium">What's included</span>
                  <span className="block font-light italic text-[#595959] mt-1">in your six months.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="lg:col-span-5 lg:text-right">
              <p className="text-base sm:text-lg text-[#595959] font-normal">Everything is agreed with you before you join.</p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {included.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: reduceMotion ? 0 : Math.min(index * 0.08, 0.4), ease: EASE }}
                className="rounded-[6px] bg-[#FFFFFF] border border-[#D9D9D9] p-7 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <span className="font-serif text-3xl font-light text-[#8A8A8A] tabular-nums">{item.number}</span>
                <div className="space-y-2.5">
                  <h3 className="font-serif text-xl font-medium text-[#0A0A0A] leading-snug">{item.title}</h3>
                  <p className="text-sm sm:text-base text-[#595959] leading-relaxed font-normal">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <Reveal
            delay={0.12}
            className="mt-14 pt-10 border-t border-[#D9D9D9] flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <p className="text-xs sm:text-sm text-[#595959] font-normal max-w-xl leading-relaxed">
              Personal development coaching. Not therapy, medical treatment, financial advice or football performance
              coaching.
            </p>
            <div className="shrink-0">
              <Button onClick={() => onNavigate('begin')}>{CTA_LABEL}</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Development journey */}
      <section className="bg-[#FFFFFF] py-24 md:py-32 px-6">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <Rule className="w-12" />
            <Reveal>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] leading-[1.12] tracking-tight text-[#0A0A0A] text-balance">
                <span className="block font-medium">Your development</span>
                <span className="block font-light italic text-[#595959] mt-1">journey</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-sm sm:text-base text-[#595959] italic font-normal pt-2">
                A flexible guide. Your priorities shape the route.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8 space-y-12">
            <div ref={journeyRef} className="relative">
              <div className="hidden sm:block absolute left-5 top-6 bottom-6 w-px bg-[#D9D9D9]" aria-hidden="true" />
              <motion.div
                aria-hidden="true"
                style={reduceMotion ? undefined : { scaleY: lineScale }}
                className="hidden sm:block absolute left-5 top-6 bottom-6 w-px bg-[#0A0A0A] origin-top"
              />
              <ol className="space-y-5">
                {journeySteps.map((step, index) => (
                  <motion.li
                    key={step.number}
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.65, delay: reduceMotion ? 0 : index * 0.06, ease: EASE }}
                    className="relative sm:pl-16"
                  >
                    <motion.div
                      initial={{ backgroundColor: '#FFFFFF', color: '#0A0A0A', borderColor: '#D9D9D9' }}
                      whileInView={{ backgroundColor: '#0A0A0A', color: '#FFFFFF', borderColor: '#0A0A0A' }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[4px] border items-center justify-center text-xs font-medium tracking-wider tabular-nums z-10"
                    >
                      {step.number}
                    </motion.div>
                    <div className="rounded-[6px] bg-[#FFFFFF] border border-[#D9D9D9] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <span className="sm:hidden inline-block font-serif text-sm font-light text-[#8A8A8A] tabular-nums">
                          {step.number}
                        </span>
                        <h3 className="font-serif text-lg sm:text-xl font-medium text-[#0A0A0A]">{step.title}</h3>
                        <p className="text-sm sm:text-base text-[#595959] font-normal">{step.description}</p>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
            <Reveal>
              <Button onClick={() => onNavigate('begin')}>{CTA_LABEL}</Button>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
