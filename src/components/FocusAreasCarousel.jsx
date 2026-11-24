import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { EASE } from '../motion';
import { focusAreas } from '../data/content';
import Button from './Button';
import Reveal from './Reveal';
import SafeImage from './SafeImage';

const filters = [
  { id: 'all', label: 'All Focus Areas' },
  { id: 'foundations', label: 'Self & Relationships' },
  { id: 'future', label: 'Direction & Change' },
];

const AUTOPLAY_MS = 4000;
const SCROLL_DURATION_MS = 700;

function easeOutCubic(t) {
  return 1 - (1 - t) ** 3;
}

export default function FocusAreasCarousel({ onNavigate }) {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [activeId, setActiveId] = useState(null);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const regionRef = useRef(null);
  const trackRef = useRef(null);
  const scrollRafRef = useRef(0);
  const dragTimeoutRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const drag = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    velocity: 0,
    lastX: 0,
    lastTime: 0,
    moved: false,
    rafId: 0,
  });

  const visibleAreas = filter === 'all' ? focusAreas : focusAreas.filter((area) => area.category === filter);

  const cancelSmoothScroll = useCallback(() => {
    if (scrollRafRef.current) {
      cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = 0;
    }
    if (trackRef.current) trackRef.current.style.scrollSnapType = '';
  }, []);

  const scrollTo = useCallback(
    (target) => {
      const track = trackRef.current;
      if (!track) return;
      cancelSmoothScroll();
      if (reduceMotion) {
        track.scrollLeft = target;
        return;
      }
      const start = track.scrollLeft;
      const distance = target - start;
      if (Math.abs(distance) < 1) return;
      track.style.scrollSnapType = 'none';
      const startTime = performance.now();
      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / SCROLL_DURATION_MS);
        const eased = easeOutCubic(progress);
        if (trackRef.current) trackRef.current.scrollLeft = start + distance * eased;
        if (progress < 1) {
          scrollRafRef.current = requestAnimationFrame(step);
        } else {
          scrollRafRef.current = 0;
          if (trackRef.current) trackRef.current.style.scrollSnapType = '';
        }
      };
      scrollRafRef.current = requestAnimationFrame(step);
    },
    [cancelSmoothScroll, reduceMotion],
  );

  const getCardStride = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 344;
    const card = track.querySelector('article');
    if (!card) return 344;
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || '24') || 24;
    return card.offsetWidth + gap;
  }, []);

  const move = useCallback(
    (direction, userInitiated = false) => {
      const track = trackRef.current;
      if (!track) return;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      if (maxScroll <= 0) return;
      const stride = getCardStride();
      const current = track.scrollLeft;
      if (direction === 'next') {
        if (current >= maxScroll - 8) {
          scrollTo(0);
        } else {
          const nextIndex = Math.round(current / stride) + 1;
          scrollTo(Math.min(maxScroll, nextIndex * stride));
        }
      } else if (current <= 8) {
        scrollTo(maxScroll);
      } else {
        const prevIndex = Math.max(0, Math.round(current / stride) - 1);
        scrollTo(prevIndex * stride);
      }
      if (userInitiated) setInteractionTick((tick) => tick + 1);
    },
    [getCardStride, scrollTo],
  );

  useEffect(() => {
    if (trackRef.current) scrollTo(0);
    setInteractionTick((tick) => tick + 1);
  }, [filter, scrollTo]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      cancelAnimationFrame(drag.current.rafId);
      cancelSmoothScroll();
      if (dragTimeoutRef.current !== null) window.clearTimeout(dragTimeoutRef.current);
    };
  }, [cancelSmoothScroll]);

  const paused = !!reduceMotion || hovering || focused || dragging || hidden || selected !== null;

  useEffect(() => {
    if (paused) return undefined;
    const id = window.setInterval(() => move('next', false), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, move, interactionTick]);

  const endDragSoon = () => {
    if (dragTimeoutRef.current !== null) window.clearTimeout(dragTimeoutRef.current);
    dragTimeoutRef.current = window.setTimeout(() => setDragging(false), 50);
  };

  const onPointerDown = (event) => {
    if (event.pointerType !== 'mouse') return;
    const track = trackRef.current;
    if (!track) return;
    cancelSmoothScroll();
    cancelAnimationFrame(drag.current.rafId);
    if (dragTimeoutRef.current !== null) window.clearTimeout(dragTimeoutRef.current);
    setDragging(true);
    drag.current.isDown = true;
    drag.current.startX = event.pageX;
    drag.current.lastX = event.pageX;
    drag.current.lastTime = performance.now();
    drag.current.scrollLeft = track.scrollLeft;
    drag.current.velocity = 0;
    drag.current.moved = false;
  };

  const onPointerMove = (event) => {
    if (!drag.current.isDown) return;
    const track = trackRef.current;
    if (!track) return;
    const delta = event.pageX - drag.current.startX;
    if (Math.abs(delta) > 6) drag.current.moved = true;
    const now = performance.now();
    const dt = Math.max(1, now - drag.current.lastTime);
    drag.current.velocity = (event.pageX - drag.current.lastX) / dt;
    drag.current.lastX = event.pageX;
    drag.current.lastTime = now;
    track.scrollLeft = drag.current.scrollLeft - delta;
  };

  const onPointerUp = () => {
    if (!drag.current.isDown) return;
    drag.current.isDown = false;
    endDragSoon();
    if (!trackRef.current || reduceMotion) return;
    let momentum = drag.current.velocity * 18;
    const glide = () => {
      if (Math.abs(momentum) < 0.4 || !trackRef.current) return;
      trackRef.current.scrollLeft -= momentum;
      momentum *= 0.92;
      drag.current.rafId = requestAnimationFrame(glide);
    };
    if (Math.abs(momentum) > 1.2) drag.current.rafId = requestAnimationFrame(glide);
  };

  const onTouchStart = () => {
    cancelSmoothScroll();
    if (dragTimeoutRef.current !== null) window.clearTimeout(dragTimeoutRef.current);
    setDragging(true);
  };

  const onTouchEnd = () => endDragSoon();

  const navButtonClasses =
    'absolute top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-[4px] bg-[#0A0A0A] border border-[#FFFFFF]/35 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:border-[#FFFFFF] hover:text-[#0A0A0A] flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]';

  return (
    <section className="dark-grain bg-[#0A0A0A] text-[#FFFFFF] py-24 md:py-32 overflow-hidden border-t border-[#FFFFFF]/15">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 pb-10 border-b border-[#FFFFFF]/15">
          <Reveal className="lg:col-span-6">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] leading-[1.12] tracking-tight text-[#FFFFFF] text-balance">
              <span className="block font-medium">Built around your life</span>
              <span className="block font-light italic text-[#FFFFFF]/85 mt-1">Explore what matters most to you</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 flex lg:justify-end">
            <div
              role="tablist"
              aria-label="Filter coaching focus areas"
              className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-[4px] bg-[#1C1C1C] border border-[#FFFFFF]/20"
            >
              {filters.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item.id)}
                    className={`relative px-3.5 sm:px-4 py-2 rounded-[3px] text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] ${
                      active ? 'bg-[#FFFFFF] text-[#0A0A0A]' : 'text-[#FFFFFF]/75 hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/10'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>

      <div
        ref={regionRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Explore what matters most to you"
        tabIndex={0}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') setHovering(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') setHovering(false);
        }}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => {
          if (regionRef.current && !regionRef.current.contains(event.relatedTarget)) setFocused(false);
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            move('prev', true);
          } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            move('next', true);
          }
        }}
        className="relative z-10 mx-auto max-w-7xl px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0A] rounded-[6px]"
      >
        <button
          type="button"
          onClick={() => move('prev', true)}
          aria-label="Previous card"
          className={`left-2 sm:left-3 ${navButtonClasses}`}
        >
          <ArrowLeft className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => move('next', true)}
          aria-label="Next card"
          className={`right-2 sm:right-3 ${navButtonClasses}`}
        >
          <ArrowRight className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.5} />
        </button>

        <div
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar cursor-grab active:cursor-grabbing select-none"
        >
          {visibleAreas.map((area, index) => {
            const isActive = activeId === area.id;
            return (
              <motion.article
                key={area.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: reduceMotion ? 0 : Math.min(index * 0.08, 0.36), ease: EASE }}
                onClick={() => {
                  if (drag.current.moved) return;
                  setActiveId(area.id);
                  setSelected(area);
                }}
                className="group relative snap-start shrink-0 w-[min(78vw,280px)] sm:w-[320px] md:w-[340px] aspect-[3/4] rounded-[6px] overflow-hidden bg-[#1C1C1C] border border-[#FFFFFF]/20 cursor-pointer transition-colors duration-300 hover:border-[#FFFFFF]/60"
              >
                <SafeImage
                  src={area.imageSrc}
                  alt={area.imageAlt}
                  fallbackLabel={area.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                    area.imagePosition || 'object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-[#0A0A0A]/55 transition-colors duration-300 group-hover:bg-[#0A0A0A]/65" />
                <div className="relative z-10 flex items-center justify-between p-5 border-b border-[#FFFFFF]/15">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF]/80">
                    {area.categoryLabel}
                  </span>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelected(area);
                    }}
                    aria-label={`Explore ${area.title}`}
                    className="w-9 h-9 rounded-[4px] border border-[#FFFFFF]/35 bg-[#0A0A0A]/75 text-[#FFFFFF] flex items-center justify-center transition-colors duration-200 group-hover:bg-[#FFFFFF] group-hover:text-[#0A0A0A] group-hover:border-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                  >
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
                <div className="absolute inset-x-0 bottom-0 z-10 p-6 bg-[#0A0A0A]/80 border-t border-[#FFFFFF]/15">
                  <div className="w-8 h-px bg-[#FFFFFF]/60 mb-3" />
                  <h3 className="font-serif text-xl sm:text-[22px] font-medium text-[#FFFFFF] leading-snug mb-2">
                    {area.title}
                  </h3>
                  <p className="text-sm text-[#FFFFFF]/80 leading-relaxed font-light">{area.subtitle}</p>
                  <p
                    className={`mt-3 text-xs text-[#FFFFFF]/70 font-normal leading-relaxed transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {area.reflectionPrompts[0]}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="focus-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/80 p-4"
          >
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-lg rounded-[6px] bg-[#FFFFFF] text-[#0A0A0A] overflow-hidden border border-[#D9D9D9]"
            >
              <div className="relative h-52 w-full overflow-hidden border-b border-[#D9D9D9]">
                <SafeImage
                  src={selected.imageSrc}
                  alt={selected.imageAlt}
                  fallbackLabel={selected.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#0A0A0A]/55" />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close detail view"
                  className="absolute top-4 right-4 w-9 h-9 rounded-[4px] bg-[#FFFFFF] border border-[#D9D9D9] text-[#0A0A0A] flex items-center justify-center hover:bg-[#0A0A0A] hover:text-[#FFFFFF] hover:border-[#0A0A0A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <div className="absolute bottom-4 left-6 right-6">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#FFFFFF]/80 font-medium mb-1">
                    {selected.categoryLabel}
                  </p>
                  <h3 id="focus-modal-title" className="font-serif text-2xl font-medium text-[#FFFFFF] leading-tight">
                    {selected.title}
                  </h3>
                </div>
              </div>
              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-base text-[#0A0A0A]/85 leading-relaxed">{selected.subtitle}.</p>
                <div className="pt-4 border-t border-[#D9D9D9] space-y-3">
                  <p className="text-[11px] uppercase font-medium tracking-[0.14em] text-[#595959]">
                    Questions we may explore together
                  </p>
                  <ul className="space-y-2.5">
                    {selected.reflectionPrompts.map((prompt) => (
                      <li key={prompt} className="text-sm text-[#0A0A0A]/85 leading-relaxed flex items-start gap-3">
                        <span className="mt-2.5 w-3 h-px bg-[#0A0A0A] shrink-0" aria-hidden="true" />
                        <span>{prompt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                  <Button
                    size="md"
                    onClick={() => {
                      setSelected(null);
                      onNavigate('begin');
                    }}
                  >
                    Arrange an Introductory Conversation
                  </Button>
                  <Button size="md" variant="secondary" onClick={() => setSelected(null)}>
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
