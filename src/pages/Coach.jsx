import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { EASE } from '../motion';
import { images, CTA_LABEL } from '../data/content';
import Button from '../components/Button';
import Rule from '../components/Rule';
import Reveal from '../components/Reveal';
import SafeImage from '../components/SafeImage';
import PageHero from '../components/PageHero';

const paragraphs = [
  'I created Beyond the Game to give professional footballers space to focus on themselves as people, alongside their careers.',
  "My background spans management, consultancy, leadership, teaching and mentoring. I hold a master's degree in Management and Consultancy and a degree in Theology. As the founder of TBO Connect, with over a decade in Christian ministry and pastoral leadership, I have supported people through important decisions, relationship challenges and seasons of change.",
  'My approach is simple: listen without judgement, ask thoughtful questions and help you turn what matters to you into practical next steps. Our conversations centre on your goals, values and future.',
  'You do not need to share my faith. Christian spiritual mentoring is separate and available only if you request it. You bring your story. We explore what comes next, together.',
];

export default function Coach({ onNavigate }) {
  const reduceMotion = useReducedMotion();
  const portraitRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: portraitRef, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  return (
    <div>
      <PageHero boldLine="Meet your coach:" italicLine="Benjamin Ocansey Ofosu" />

      <section className="bg-[#FFFFFF] py-20 md:py-28 px-6">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div ref={portraitRef} className="lg:col-span-5 flex flex-col w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px]">
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: EASE }}
              className="relative rounded-[6px] overflow-hidden bg-[#F2F2F2] border border-[#D9D9D9] aspect-[746/1573] w-full"
            >
              <motion.div style={reduceMotion ? undefined : { y: parallaxY }} className="w-full h-[108%] -mt-[4%]">
                <SafeImage
                  src={images.coachPortrait.src}
                  alt={images.coachPortrait.alt}
                  fallbackLabel="Benjamin Ocansey Ofosu"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {!reduceMotion && (
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleY: 1 }}
                  whileInView={{ scaleY: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
                  className="absolute inset-0 bg-[#0A0A0A] origin-top pointer-events-none"
                />
              )}
            </motion.div>
            <Reveal
              delay={0.2}
              className="mt-4 pt-3 border-t border-[#D9D9D9] flex items-center justify-between text-xs text-[#595959]"
            >
              <span>Benjamin Ocansey Ofosu</span>
              <span aria-hidden="true">·</span>
              <span>Founder &amp; Coach, UK</span>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-6 flex flex-col justify-center space-y-8">
            <Rule className="w-12" />
            <div className="space-y-6 text-base sm:text-[17px] text-[#0A0A0A]/85 leading-[1.8] max-w-[62ch]">
              {paragraphs.map((text, index) => (
                <Reveal key={index} delay={index * 0.1} duration={0.65}>
                  <p className={index === 0 ? 'font-serif text-xl sm:text-2xl text-[#0A0A0A] leading-snug' : ''}>{text}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.3} className="pt-2">
              <Button onClick={() => onNavigate('begin')}>{CTA_LABEL}</Button>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
