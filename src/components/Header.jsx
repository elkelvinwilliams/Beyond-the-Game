import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { EASE } from '../motion';
import { navItems, logo } from '../data/content';

export default function Header({ currentPage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const go = (page) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <motion.header
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: EASE }}
      className="fixed top-3 sm:top-5 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none"
    >
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <div className="flex items-center justify-between gap-2 sm:gap-4 lg:gap-8 rounded-[6px] px-3.5 sm:px-6 py-1.5 bg-[#FFFFFF] border border-[#D9D9D9] text-[#0A0A0A]">
          <button
            type="button"
            onClick={() => go('home')}
            aria-label="Beyond the Game, home"
            className="flex items-center shrink-0 hover:opacity-80 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] rounded-[4px] px-1 py-0.5"
          >
            <img src={logo.dark} alt={logo.alt} className="h-12 sm:h-14 w-auto" />
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-normal text-[#595959]"
          >
            {navItems.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative py-1.5 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] rounded-[2px] ${
                    active ? 'text-[#0A0A0A] font-medium' : 'text-[#595959] hover:text-[#0A0A0A]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#0A0A0A] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => go('begin')}
              className={`px-3.5 sm:px-5 py-2 rounded-[4px] text-xs sm:text-sm font-medium border transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 ${
                currentPage === 'begin'
                  ? 'bg-[#FFFFFF] text-[#0A0A0A] border-[#0A0A0A]'
                  : 'bg-[#0A0A0A] text-[#FFFFFF] border-[#0A0A0A] hover:bg-[#FFFFFF] hover:text-[#0A0A0A]'
              }`}
            >
              Begin
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[4px] text-[#0A0A0A] hover:bg-[#F2F2F2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
            >
              {menuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="lg:hidden mt-2 rounded-[6px] bg-[#FFFFFF] border border-[#D9D9D9] p-3"
            >
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.045 } },
                }}
                className="flex flex-col divide-y divide-[#D9D9D9]/60"
              >
                {navItems.map((item) => {
                  const active = currentPage === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      onClick={() => go(item.id)}
                      aria-current={active ? 'page' : undefined}
                      variants={{
                        hidden: { opacity: 0, x: reduceMotion ? 0 : -6 },
                        visible: { opacity: 1, x: 0, transition: { duration: 0.25, ease: EASE } },
                      }}
                      className={`w-full text-left px-3 py-3 text-sm transition-colors duration-150 min-h-[44px] flex items-center justify-between ${
                        active
                          ? 'text-[#0A0A0A] font-medium bg-[#F2F2F2]'
                          : 'text-[#595959] hover:text-[#0A0A0A] hover:bg-[#F2F2F2]/60'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && <span className="w-5 h-px bg-[#0A0A0A]" aria-hidden="true" />}
                    </motion.button>
                  );
                })}
              </motion.div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
