import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { EASE } from '../motion';
import Button from './Button';

const STORAGE_KEY = 'btg_cookie_consent_v1';

function readStoredConsent() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed.analytics !== 'boolean') return null;
    return {
      essential: true,
      analytics: parsed.analytics,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

const bannerButtonClasses =
  'w-full min-h-[42px] px-3 py-2.5 rounded-[4px] border border-[#FFFFFF]/35 text-xs sm:text-sm font-medium text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0A] hover:border-[#FFFFFF] transition-colors whitespace-nowrap text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]';

export default function CookieConsent({ onNavigate, preferencesOpen, onOpenPreferences, onClosePreferences }) {
  const [decided, setDecided] = useState(true);
  const [analytics, setAnalytics] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const stored = readStoredConsent();
    if (stored) {
      setDecided(true);
      setAnalytics(stored.analytics);
    } else {
      setDecided(false);
      setAnalytics(false);
    }
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape' && preferencesOpen) onClosePreferences();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [preferencesOpen, onClosePreferences]);

  const save = (allowAnalytics) => {
    const record = { essential: true, analytics: allowAnalytics, updatedAt: new Date().toISOString() };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Storage may be unavailable; the choice still applies for this visit.
    }
    setAnalytics(allowAnalytics);
    setDecided(true);
    onClosePreferences();
  };

  return (
    <>
      <AnimatePresence>
        {!decided && !preferencesOpen && (
          <motion.aside
            role="region"
            aria-label="Cookie consent"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="fixed bottom-4 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none"
          >
            <div className="mx-auto max-w-5xl pointer-events-auto rounded-[6px] bg-[#0A0A0A] text-[#FFFFFF] border border-[#FFFFFF]/25 px-5 py-5 sm:px-7 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-8">
              <div className="space-y-1.5 max-w-xl">
                <p className="text-[11px] uppercase font-medium tracking-[0.14em] text-[#8A8A8A]">Cookie preferences</p>
                <p className="text-xs sm:text-sm text-[#FFFFFF]/85 leading-relaxed font-light">
                  We use essential cookies to keep this site working. Optional analytics cookies are only set if you
                  accept them.{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('privacy-policy')}
                    className="text-[#FFFFFF] underline decoration-[#8A8A8A] underline-offset-4 hover:decoration-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                  >
                    Privacy Policy
                  </button>
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full lg:w-[432px] shrink-0">
                <button type="button" onClick={onOpenPreferences} className={bannerButtonClasses}>
                  Preferences
                </button>
                <button type="button" onClick={() => save(false)} className={bannerButtonClasses}>
                  Reject optional
                </button>
                <button
                  type="button"
                  onClick={() => save(true)}
                  className="w-full min-h-[42px] px-3 py-2.5 rounded-[4px] border border-[#FFFFFF] bg-[#FFFFFF] text-xs sm:text-sm font-medium text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF] transition-colors whitespace-nowrap text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
                >
                  Accept all
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {preferencesOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            onClick={onClosePreferences}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/80 p-4"
          >
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-lg rounded-[6px] bg-[#FFFFFF] text-[#0A0A0A] p-6 sm:p-8 border border-[#D9D9D9] space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="w-8 h-px bg-[#0A0A0A] mb-3" />
                  <h2 id="cookie-modal-title" className="font-serif text-xl sm:text-2xl font-medium text-[#0A0A0A]">
                    Cookie preferences
                  </h2>
                  <p className="text-sm text-[#595959] font-normal">Choose which cookies you are comfortable allowing.</p>
                </div>
                <button
                  type="button"
                  onClick={onClosePreferences}
                  aria-label="Close cookie preferences"
                  className="w-9 h-9 rounded-[4px] bg-[#FFFFFF] border border-[#D9D9D9] text-[#0A0A0A] flex items-center justify-center hover:bg-[#0A0A0A] hover:text-[#FFFFFF] hover:border-[#0A0A0A] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="rounded-[4px] bg-[#F2F2F2] p-5 border border-[#D9D9D9] flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-[#0A0A0A]">Essential cookies</p>
                    <p className="text-xs text-[#595959] leading-relaxed font-normal">
                      Required for basic site functionality and saving your cookie choice.
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#595959] whitespace-nowrap shrink-0 pt-0.5">Always on</span>
                </div>

                <div className="rounded-[4px] bg-[#F2F2F2] p-5 border border-[#D9D9D9] flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <label htmlFor="analytics-cookie-toggle" className="text-sm font-medium text-[#0A0A0A] cursor-pointer">
                      Analytics cookies
                    </label>
                    <p className="text-xs text-[#595959] leading-relaxed font-normal">
                      Limited technical data to understand overall site visits. Off by default unless you choose to
                      enable them.
                    </p>
                  </div>
                  <button
                    id="analytics-cookie-toggle"
                    type="button"
                    role="switch"
                    aria-checked={analytics}
                    onClick={() => setAnalytics((value) => !value)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 ${
                      analytics ? 'bg-[#0A0A0A]' : 'bg-[#D9D9D9]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-[#FFFFFF] transition-transform duration-200 ${
                        analytics ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#D9D9D9]">
                <button
                  type="button"
                  onClick={() => {
                    onClosePreferences();
                    onNavigate('privacy-policy');
                  }}
                  className="text-xs text-[#595959] underline decoration-[#8A8A8A] underline-offset-4 hover:text-[#0A0A0A] text-left"
                >
                  Read Privacy Policy
                </button>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button size="sm" variant="secondary" onClick={() => save(false)}>
                    Reject optional
                  </Button>
                  <Button size="sm" onClick={() => save(analytics)}>
                    Save preferences
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
