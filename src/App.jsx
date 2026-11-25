import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { EASE } from './motion';
import { applyPageMeta } from './seo';
import ScrollProgress from './components/ScrollProgress';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import Home from './pages/Home';
import Coach from './pages/Coach';
import Programme from './pages/Programme';
import Privacy from './pages/Privacy';
import Expect from './pages/Expect';
import Faqs from './pages/Faqs';
import Begin from './pages/Begin';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ForAgents from './pages/ForAgents';
import ThankYou from './pages/ThankYou';

const pathToPage = {
  '/': 'home',
  '/home': 'home',
  '/meet-your-coach': 'coach',
  '/the-programme': 'programme',
  '/your-privacy': 'privacy',
  '/what-to-expect': 'expect',
  '/faqs': 'faqs',
  '/begin': 'begin',
  '/privacy-policy': 'privacy-policy',
  '/for-agents-and-clubs': 'for-agents',
  '/thank-you': 'thank-you',
};

const hashToPage = {
  '#home': 'home',
  '#meet-your-coach': 'coach',
  '#the-programme': 'programme',
  '#your-privacy': 'privacy',
  '#what-to-expect': 'expect',
  '#faqs': 'faqs',
  '#begin': 'begin',
  '#privacy-policy': 'privacy-policy',
  '#for-agents-and-clubs': 'for-agents',
  '#thank-you': 'thank-you',
};

const pageToPath = {
  home: '/',
  coach: '/meet-your-coach',
  programme: '/the-programme',
  privacy: '/your-privacy',
  expect: '/what-to-expect',
  faqs: '/faqs',
  begin: '/begin',
  'privacy-policy': '/privacy-policy',
  'for-agents': '/for-agents-and-clubs',
  'thank-you': '/thank-you',
};

// Only this in-page anchor is deep-linkable (home → programme "What's included").
const SCROLL_TARGETS = ['whats-included'];

// Hash routing keeps every page under one URL path, for hosts that serve a
// single static page (preview builds). Enable with VITE_HASH_ROUTING=1.
const HASH_ROUTING = import.meta.env.VITE_HASH_ROUTING === '1';

const pageToHash = Object.fromEntries(Object.entries(hashToPage).map(([hash, page]) => [page, hash]));

function pageFromLocation() {
  if (!HASH_ROUTING) {
    const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
    if (pathToPage[path]) return pathToPage[path];
  }
  return hashToPage[window.location.hash.toLowerCase()] ?? 'home';
}

function scrollTargetFromHash() {
  const hash = window.location.hash.replace(/^#/, '');
  return SCROLL_TARGETS.includes(hash) ? hash : null;
}

const pages = {
  home: Home,
  coach: Coach,
  programme: Programme,
  privacy: Privacy,
  expect: Expect,
  faqs: Faqs,
  begin: Begin,
  'privacy-policy': PrivacyPolicy,
  'for-agents': ForAgents,
  'thank-you': ThankYou,
};

function Site() {
  const [page, setPage] = useState(pageFromLocation);
  const [cookiePrefsOpen, setCookiePrefsOpen] = useState(false);
  const [pendingScroll, setPendingScroll] = useState(scrollTargetFromHash);
  const reduceMotion = useReducedMotion();

  const scrollToTarget = useCallback(
    (id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      setPendingScroll(null);
    },
    [reduceMotion],
  );

  const navigate = useCallback(
    (nextPage, anchor) => {
      setPage(nextPage);
      if (HASH_ROUTING) {
        const hash = pageToHash[nextPage];
        if (window.location.hash !== hash) window.history.pushState(null, '', hash);
      } else {
        const path = pageToPath[nextPage];
        const url = anchor ? `${path}#${anchor}` : path;
        if (window.location.pathname !== path || window.location.hash !== (anchor ? `#${anchor}` : '')) {
          window.history.pushState(null, '', url);
        }
      }
      if (anchor) {
        setPendingScroll(anchor);
      } else {
        setPendingScroll(null);
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    },
    [reduceMotion],
  );

  useEffect(() => {
    applyPageMeta(page);
  }, [page]);

  useEffect(() => {
    if (!pendingScroll) return undefined;
    const id = window.setTimeout(() => scrollToTarget(pendingScroll), 480);
    return () => window.clearTimeout(id);
  }, [page, pendingScroll, scrollToTarget]);

  useEffect(() => {
    const onLocationChange = () => {
      setPage(pageFromLocation());
      const target = scrollTargetFromHash();
      if (target) {
        setPendingScroll(target);
      } else {
        setPendingScroll(null);
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    };
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, [reduceMotion]);

  const Page = pages[page];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0A0A0A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-5 focus:py-3 focus:rounded-[4px] focus:bg-[#0A0A0A] focus:text-[#FFFFFF] focus:border focus:border-[#FFFFFF] focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>
      <ScrollProgress />
      <Header currentPage={page} onNavigate={navigate} />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            transition={{ duration: 0.42, ease: EASE }}
            onAnimationComplete={() => {
              if (pendingScroll) scrollToTarget(pendingScroll);
            }}
          >
            <Page onNavigate={navigate} />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer onNavigate={navigate} onOpenCookiePreferences={() => setCookiePrefsOpen(true)} />
      <CookieConsent
        onNavigate={navigate}
        preferencesOpen={cookiePrefsOpen}
        onOpenPreferences={() => setCookiePrefsOpen(true)}
        onClosePreferences={() => setCookiePrefsOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Site />
    </MotionConfig>
  );
}
