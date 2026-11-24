import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { EASE } from '../motion';
import { images, CTA_LABEL } from '../data/content';
import Button from '../components/Button';
import Rule from '../components/Rule';
import Reveal from '../components/Reveal';
import SafeImage from '../components/SafeImage';
import PageHero from '../components/PageHero';

export default function Privacy({ onNavigate }) {
  const reduceMotion = useReducedMotion();
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  return (
    <div>
      <PageHero boldLine="Your privacy" italicLine="matters" />

      <section className="bg-[#FFFFFF] py-20 md:py-28 px-6 overflow-hidden">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div ref={imageRef} className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: EASE }}
              className="h-full min-h-[320px] rounded-[6px] overflow-hidden border border-[#D9D9D9] bg-[#F2F2F2]"
            >
              <motion.div style={reduceMotion ? undefined : { y: parallaxY }} className="w-full h-[110%] -mt-[5%]">
                <SafeImage
                  src={images.deskNotebook.src}
                  alt={images.deskNotebook.alt}
                  fallbackLabel="Private coaching space"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </motion.div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: reduceMotion ? 0 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, ease: EASE }}
                className="rounded-[6px] bg-[#F2F2F2] border border-[#D9D9D9] p-8 sm:p-10 space-y-4"
              >
                <Rule className="w-10" />
                <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#0A0A0A]">Care and discretion</h2>
                <p className="text-base text-[#0A0A0A]/80 leading-[1.75] font-normal">
                  Your information will not be shared with your introducer, club, agent or others without an appropriate
                  basis.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: reduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
                className="rounded-[6px] bg-[#FFFFFF] border border-[#D9D9D9] p-8 sm:p-10 space-y-4"
              >
                <Rule className="w-10" delay={0.12} />
                <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#0A0A0A]">Clear limits, explained first</h2>
                <p className="text-base text-[#0A0A0A]/80 leading-[1.75] font-normal">
                  Safety and legal obligations can limit confidentiality. We explain these before coaching begins.
                </p>
              </motion.div>
            </div>
            <Reveal delay={0.18} className="pt-4">
              <Button onClick={() => onNavigate('begin')}>{CTA_LABEL}</Button>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
