import { motion, useReducedMotion } from 'motion/react';
import { EASE } from '../motion';
import { navItems, contact, logo } from '../data/content';
import Rule from './Rule';

export default function Footer({ onNavigate, onOpenCookiePreferences }) {
  const reduceMotion = useReducedMotion();

  return (
    <footer className="dark-grain bg-[#1C1C1C] text-[#FFFFFF] border-t border-[#FFFFFF]/15">
      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative z-10 mx-auto max-w-6xl px-6 py-16 md:py-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#FFFFFF]/15">
          <div className="md:col-span-5 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Beyond the Game, home"
              className="block hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] rounded-[2px]"
            >
              <img src={logo.light} alt={logo.alt} className="h-24 w-auto" />
            </button>
            <Rule tone="light" className="w-10" />
            <p className="text-sm leading-relaxed text-[#FFFFFF]/75 max-w-sm font-light">
              Private, one-to-one personal development for professional footballers.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-3 space-y-4">
            <h2 className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8A8A8A]">Navigation</h2>
            <ul className="space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-[#FFFFFF]/80 hover:text-[#FFFFFF] transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] rounded-[2px]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('begin')}
                  className="text-[#FFFFFF] underline decoration-[#8A8A8A] underline-offset-4 hover:decoration-[#FFFFFF] transition-colors font-medium text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] rounded-[2px]"
                >
                  Begin
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('for-agents')}
                  className="text-[#FFFFFF]/80 hover:text-[#FFFFFF] transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] rounded-[2px]"
                >
                  For Agents &amp; Clubs
                </button>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4 space-y-4">
            <h2 className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8A8A8A]">Contact</h2>
            <div className="space-y-2 text-sm text-[#FFFFFF]/85 font-light">
              <p className="font-medium text-[#FFFFFF]">{contact.name}</p>
              <p>
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-[#FFFFFF] underline decoration-[#8A8A8A]/70 underline-offset-4 hover:decoration-[#FFFFFF] transition-colors"
                >
                  {contact.email}
                </a>
              </p>
              <p>
                <a href={contact.phoneHref} className="hover:text-[#FFFFFF] transition-colors tabular-nums">
                  {contact.phone}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#FFFFFF]/65 leading-relaxed">
          <p>
            Personal development coaching. Not therapy, medical treatment, financial advice or football
            performance coaching.
          </p>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('privacy-policy')}
              className="text-[#FFFFFF]/75 hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-[#FFFFFF]/30">
              ·
            </span>
            <button
              type="button"
              onClick={onOpenCookiePreferences}
              className="text-[#FFFFFF]/75 hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
            >
              Cookie Settings
            </button>
            <span aria-hidden="true" className="text-[#FFFFFF]/30">
              ·
            </span>
            <p className="sm:whitespace-nowrap">© {new Date().getFullYear()} Beyond the Game. All rights reserved.</p>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
