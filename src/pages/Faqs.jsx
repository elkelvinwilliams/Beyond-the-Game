import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { EASE } from '../motion';
import { CTA_LABEL } from '../data/content';
import Button from '../components/Button';
import Rule from '../components/Rule';
import Reveal from '../components/Reveal';
import PageHero from '../components/PageHero';

const faqGroups = [
  {
    label: 'ABOUT THE PROGRAMME',
    items: [
      {
        id: 'what-is-beyond-the-game',
        question: 'What is Beyond the Game?',
        answer:
          'Beyond the Game is a private, one-to-one personal development programme for adult professional footballers, led by Benjamin Ocansey Ofosu. It offers a calm, confidential space away from expectations to focus on your goals, relationships, decisions and future.',
      },
      {
        id: 'is-it-football-coaching',
        question: 'Is this football performance coaching or therapy?',
        answer:
          'No. Beyond the Game is personal development coaching. It is not therapy, medical treatment, financial advice or football performance coaching.',
      },
      {
        id: 'how-long-is-programme',
        question: 'How is the programme structured?',
        answer:
          'The programme runs over six months with two sessions per month (12 sessions in total, each approximately 60 minutes). The topics and pace are flexible, guided by your priorities.',
      },
    ],
  },
  {
    label: 'CONFIDENTIALITY & EXPECTATIONS',
    items: [
      {
        id: 'do-i-need-a-problem',
        question: 'Do I need a problem to start?',
        answer:
          'No. You do not need to have a problem to solve or everything figured out. You simply need to be willing to explore what matters to you.',
      },
      {
        id: 'privacy-and-club',
        question: 'Will my information be shared with my club or agent?',
        answer:
          'Your information will not be shared with your introducer, club, agent or others without an appropriate basis. Safety and legal obligations can limit confidentiality, and these are explained clearly before coaching begins.',
      },
      {
        id: 'faith-optional',
        question: 'Do I need to share your faith?',
        answer:
          'No. Our conversations centre on your goals, values and future. Christian spiritual mentoring is separate and available only if you request it.',
      },
    ],
  },
  {
    label: 'GETTING STARTED',
    items: [
      {
        id: 'first-call-contract',
        question: 'Is the first call a contract?',
        answer:
          'No, the introduction is not a coaching contract. It is a short, informal conversation to meet and decide together whether the programme fits. Coaching begins only after the agreed onboarding process.',
      },
      {
        id: 'are-fees-discussed',
        question: 'Are fees discussed?',
        answer: 'Yes, fees, scheduling and formal terms are discussed before you join.',
      },
    ],
  },
];

export default function Faqs({ onNavigate }) {
  const [openId, setOpenId] = useState(faqGroups[0].items[0].id);
  const reduceMotion = useReducedMotion();

  const toggle = (id) => setOpenId((current) => (current === id ? null : id));

  return (
    <div>
      <PageHero
        boldLine="Questions,"
        italicLine="answered simply."
        subtitle="Everything you may want to know before our first conversation."
      />

      <section className="bg-[#FFFFFF] py-20 md:py-28 px-6">
        <div className="mx-auto max-w-6xl divide-y divide-[#D9D9D9] border-t border-[#D9D9D9]">
          {faqGroups.map((group, groupIndex) => (
            <div
              key={group.label}
              className="py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <Reveal delay={groupIndex * 0.05} className="lg:col-span-4 space-y-4">
                <span className="font-serif text-3xl font-light text-[#8A8A8A] tabular-nums block">
                  {String(groupIndex + 1).padStart(2, '0')}
                </span>
                <Rule className="w-10" />
                <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#595959]">{group.label}</h2>
              </Reveal>

              <div className="lg:col-span-8 space-y-4">
                {group.items.map((item, itemIndex) => {
                  const open = openId === item.id;
                  const panelId = `faq-panel-${item.id}`;
                  const buttonId = `faq-button-${item.id}`;
                  return (
                    <Reveal
                      key={item.id}
                      delay={Math.min(itemIndex * 0.06, 0.24)}
                      className="rounded-[6px] bg-[#FFFFFF] border border-[#D9D9D9] overflow-hidden"
                    >
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => toggle(item.id)}
                        className="w-full px-6 sm:px-8 py-6 text-left flex items-center justify-between gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-inset"
                      >
                        <span className="font-serif text-lg sm:text-xl font-medium text-[#0A0A0A]">{item.question}</span>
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
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            animate={reduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 sm:px-8 pb-7 pt-4 text-base text-[#595959] leading-[1.75] font-normal border-t border-[#D9D9D9]">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="pt-14 grid grid-cols-1 lg:grid-cols-12">
            <Reveal delay={0.1} className="lg:col-span-8 lg:col-start-5">
              <Button onClick={() => onNavigate('begin')}>{CTA_LABEL}</Button>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
