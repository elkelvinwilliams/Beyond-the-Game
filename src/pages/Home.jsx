import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { EASE } from '../motion';
import { images, spacePrinciples, CTA_LABEL } from '../data/content';
import Button from '../components/Button';
import Rule from '../components/Rule';
import Reveal from '../components/Reveal';
import SafeImage from '../components/SafeImage';
import FocusAreasCarousel from '../components/FocusAreasCarousel';

const highlights = [
  { number: '01', title: 'Private one-to-one sessions', description: '12 private sessions over six months.' },
  { number: '02', title: 'Introductory conversation', description: 'A short, informal chat with no pressure to join.' },
  { number: '03', title: 'Agreed check-ins', description: 'Optional brief check-ins to suit your schedule.' },
  { number: '04', title: 'Your next-chapter plan', description: 'A 90-day action plan to carry forward.' },
];

export default function Home({ onNavigate }) {
  const reduceMotion = useReducedMotion();

  return (
    <div>
      {/* Hero */}
      <section className="dark-grain relative min-h-[100svh] flex items-end overflow-hidden bg-[#0A0A0A] text-[#FFFFFF]">
        <motion.div
          aria-hidden="true"
          initial={{ scale: 1 }}
          animate={reduceMotion ? { scale: 1 } : { scale: 1.05 }}
          transition={
            reduceMotion ? { duration: 0 } : { duration: 24, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }
          }
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <SafeImage
            src={images.heroTunnel.src}
            alt={images.heroTunnel.alt}
            fallbackLabel="Beyond the Game"
            priority
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[#0A0A0A]/60" />
        <div className="relative z-10 w-full mx-auto max-w-6xl px-6 pt-36 pb-20 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-9 space-y-6">
              <Rule tone="light" className="w-12" />
              <h1 className="font-serif text-4xl sm:text-6xl md:text-[72px] leading-[1.06] tracking-tight text-[#FFFFFF] text-balance">
                <motion.span
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
                  className="block font-medium"
                >
                  More than a player.
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.34, ease: EASE }}
                  className="block font-light italic text-[#FFFFFF]/90 mt-1"
                >
                  More than the game.
                </motion.span>
              </h1>
              <motion.p
                initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
                className="max-w-xl text-base sm:text-lg text-[#FFFFFF]/80 font-light leading-relaxed"
              >
                Private, one-to-one personal development for professional footballers.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.65, ease: EASE }}
                className="pt-2"
              >
                <Button surface="dark" onClick={() => onNavigate('begin')}>
                  {CTA_LABEL}
                </Button>
              </motion.div>
            </div>
            <div className="hidden lg:flex lg:col-span-3 justify-end">
              <motion.button
                type="button"
                onClick={() => {
                  const target = document.getElementById('home-intro');
                  if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
                }}
                aria-label="Scroll down to learn more"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
                className="group flex flex-col items-center gap-3 text-[#FFFFFF]/65 hover:text-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] rounded-[4px] p-2"
              >
                <span className="w-px h-14 bg-[#FFFFFF]/45 group-hover:bg-[#FFFFFF] transition-colors" />
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section id="home-intro" className="bg-[#FFFFFF] py-24 md:py-32 px-6">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <Rule className="w-12" />
              <Reveal>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] leading-[1.1] tracking-tight text-[#0A0A0A] text-balance">
                  <span className="block font-medium">Your career matters.</span>
                  <span className="block font-light italic text-[#595959] mt-1">So do you.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.14}>
              <div className="aspect-[4/3] rounded-[6px] overflow-hidden border border-[#D9D9D9] bg-[#F2F2F2]">
                <SafeImage
                  src={images.bootsOnGrass.src}
                  alt={images.bootsOnGrass.alt}
                  fallbackLabel="Quiet morning pitch"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-20 space-y-6 text-base sm:text-[17px] text-[#0A0A0A]/85 leading-[1.8] max-w-[62ch] font-normal">
            <Reveal delay={0.1}>
              <p>
                Professional football can be exciting, demanding and unpredictable. With so much attention on
                performance, it is not always easy to find time to think about your own goals, relationships,
                decisions and future.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                Beyond the Game offers a private space to do just that. This is your opportunity to step away from
                expectations, have honest conversations and invest in yourself as a person. You do not need to have a
                problem to solve or everything figured out. You simply need to be willing to explore what matters to
                you.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="bg-[#F2F2F2] border-y border-[#D9D9D9] py-20 md:py-28 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7 space-y-4">
              <Reveal>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#595959]">WHAT YOU GET</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] leading-[1.12] tracking-tight text-[#0A0A0A] text-balance">
                  <span className="block font-medium">Support that fits</span>
                  <span className="block font-light italic text-[#595959] mt-1">around your life.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="lg:col-span-5 lg:text-right">
              <p className="text-base text-[#595959] font-normal">Private, flexible and led by you.</p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D9D9D9] border border-[#D9D9D9] rounded-[6px] overflow-hidden">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: reduceMotion ? 0 : index * 0.1, ease: EASE }}
                className="bg-[#FFFFFF] p-7 sm:p-8 flex flex-col justify-between space-y-8"
              >
                <span className="font-serif text-3xl font-light text-[#8A8A8A] tabular-nums">{item.number}</span>
                <div className="space-y-2.5">
                  <h3 className="font-serif text-lg font-medium text-[#0A0A0A] leading-snug">{item.title}</h3>
                  <p className="text-sm text-[#595959] leading-relaxed font-normal">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-10 text-center">
            <a
              href="/the-programme#whats-included"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('programme', 'whats-included');
              }}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-[4px] text-sm font-medium text-[#0A0A0A] underline decoration-[#D9D9D9] underline-offset-4 hover:decoration-[#0A0A0A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
            >
              <span>See everything included</span>
              <ArrowRight
                className="w-4 h-4 text-[#0A0A0A] transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>
      </section>

      {/* A space that belongs to you */}
      <section className="bg-[#FFFFFF] py-24 md:py-32 px-6">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <Rule className="w-12" />
            <Reveal>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] leading-[1.12] tracking-tight text-[#0A0A0A] text-balance">
                <span className="block font-medium">A space that belongs</span>
                <span className="block font-light italic text-[#595959] mt-1">to you</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 divide-y divide-[#D9D9D9] border-y border-[#D9D9D9]">
            {spacePrinciples.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: reduceMotion ? 0 : index * 0.1, ease: EASE }}
                className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-baseline"
              >
                <span className="sm:col-span-3 font-serif text-4xl sm:text-5xl font-light text-[#8A8A8A] tabular-nums">
                  {item.number}
                </span>
                <div className="sm:col-span-9 space-y-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#0A0A0A] leading-snug">{item.title}</h3>
                  <p className="text-sm sm:text-base text-[#595959] leading-relaxed font-normal">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FocusAreasCarousel onNavigate={onNavigate} />

      {/* Closing CTA */}
      <section className="dark-grain bg-[#1C1C1C] text-[#FFFFFF] border-t border-[#FFFFFF]/15 py-20 md:py-28 px-6">
        <Reveal className="relative z-10 mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-6">
            <Rule tone="light" className="w-12" />
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[48px] leading-[1.1] tracking-tight text-balance">
              <span className="block font-medium">There is more to your story</span>
              <span className="block font-light italic text-[#FFFFFF]/85 mt-1">than the game you play.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <Button surface="dark" onClick={() => onNavigate('begin')}>
              {CTA_LABEL}
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
