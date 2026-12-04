import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { yearlyActivities } from '../data/content';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { TextReveal } from '../components/TextReveal';

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'] as const;
const toDevanagari = (num: number, pad = 2) =>
  String(num)
    .padStart(pad, '0')
    .split('')
    .map((ch) => DEVANAGARI_DIGITS[Number(ch)] ?? ch)
    .join('');

interface LightboxState {
  title: string;
  images: string[];
  index: number;
}

export const ActivitiesRoute: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<string>(yearlyActivities[0]?.year || '2026');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const { hash } = useLocation();

  // Switch active year when navigating via #year-YYYY or #event-YYYY-N
  useEffect(() => {
    const clean = hash.replace('#', '');
    if (!clean) return;
    const yearMatch = clean.match(/^(?:year|event)-(\d{4})/);
    if (yearMatch) {
      const targetYear = yearMatch[1];
      if (yearlyActivities.some((g) => g.year === targetYear)) {
        setSelectedYear(targetYear);
        if (clean.startsWith('event-')) {
          setTimeout(() => {
            const el = document.getElementById(clean);
            if (el) {
              const y = el.getBoundingClientRect().top + window.pageYOffset - 90;
              window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
            }
          }, 120);
        }
      }
    }
  }, [hash]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const activeGroup =
    yearlyActivities.find((g) => g.year === selectedYear) || yearlyActivities[0];

  return (
    <div className="pt-32 sm:pt-40 max-w-6xl mx-auto px-4 sm:px-8">
      {/* Breadcrumb / Back Link */}
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-matter-text font-bold text-[#801818] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>मुख्य पृष्ठ पर लौटें</span>
        </Link>
      </div>

      {/* Section Header */}
      <div className="mb-10">
        <span className="text-sm uppercase tracking-widest text-[#801818] font-bold font-mono block">
          आयोजन, कार्यशालाएँ एवं छायाचित्र
        </span>
        <TextReveal
          text="गतिविधियाँ एवं कार्यक्रम"
          as="h1"
          staggerDelay={0.07}
          duration={0.75}
          className="font-heading-main text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#1c1917] mt-2 block"
        />
        <TextReveal
          text="भारतीय प्रौद्योगिकी संस्थान इंदौर के राजभाषा प्रकोष्ठ द्वारा आयोजित वर्षवार कार्यक्रम एवं झलकियाँ"
          as="p"
          staggerDelay={0.05}
          duration={0.75}
          className="font-heading-sub text-xl sm:text-2xl md:text-3xl text-stone-700 mt-3 font-semibold block"
        />
      </div>

      {/* Clean Year Selector Bar */}
      <div
        className="flex flex-wrap items-center gap-x-8 gap-y-2 border-b-2 border-[#E2DBD0] mb-10"
        role="tablist"
        aria-label="वर्ष चयन"
      >
        <span className="text-xs font-mono uppercase tracking-widest text-stone-500 font-bold pb-3">
          वर्ष चुनें:
        </span>
        {yearlyActivities.map((group) => {
          const isSelected = group.year === activeGroup.year;
          return (
            <button
              key={group.year}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedYear(group.year)}
              className={`font-heading-sub text-xl sm:text-2xl font-bold pb-3 -mb-[2px] border-b-2 transition-colors cursor-pointer flex items-baseline gap-1.5 ${
                isSelected
                  ? 'border-[#801818] text-[#801818]'
                  : 'border-transparent text-stone-500 hover:text-stone-900'
              }`}
            >
              <span>{group.year}</span>
              <span className="text-xs sm:text-sm font-normal text-stone-400">
                ({toDevanagari(group.events.length, 1)})
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Year Events: Full Matter + All Photos Directly Visible */}
      <motion.section
        key={activeGroup.year}
        id={`year-${activeGroup.year}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="scroll-mt-24"
      >
          {/* Year Sub-Bar */}
          <div className="flex items-baseline justify-between pb-4 mb-2 border-b border-[#E2DBD0]">
            <h2 className="font-heading-main text-3xl sm:text-4xl md:text-5xl font-bold text-[#801818]">
              वर्ष {activeGroup.year} के कार्यक्रम
            </h2>
            <span className="font-matter-text text-xs sm:text-sm text-stone-500 font-semibold">
              कुल {toDevanagari(activeGroup.events.length, 1)} आयोजन
            </span>
          </div>

          {/* All Events for the Selected Year (No Accordions / No Hidden Arrows) */}
          <div className="divide-y divide-[#E2DBD0]">
            {activeGroup.events.map((ev, idx) => (
              <article key={ev.id} id={ev.id} className="scroll-mt-24 py-8 sm:py-10 space-y-5">
                {/* Event Number + Heading + Date */}
                <div className="flex items-baseline gap-3 sm:gap-4">
                  <span className="font-matter-text text-base sm:text-lg text-[#801818] font-bold shrink-0">
                    {toDevanagari(idx + 1)}.
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading-sub text-2xl sm:text-3xl md:text-[32px] font-bold text-stone-900 leading-snug">
                      {ev.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-matter-text text-stone-500 font-medium">
                      {ev.date}
                      {ev.images.length > 0 && (
                        <span> • {toDevanagari(ev.images.length, 1)} छायाचित्र</span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Full Hindi Matter */}
                <div className="pl-0 sm:pl-9 space-y-4">
                  {ev.description.split('\n\n').map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="font-matter-text text-lg sm:text-xl text-stone-800 leading-[1.85] text-left"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {/* Event Photos */}
                {ev.images.length > 0 && (
                  <div
                    className={`pl-0 sm:pl-9 pt-2 pb-2 ${
                      ev.images.length === 1
                        ? 'flex justify-start'
                        : 'grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {ev.images.map((imgSrc, imgIdx) => {
                      const isSingle = ev.images.length === 1;
                      return (
                        <button
                          key={imgSrc}
                          type="button"
                          onClick={() =>
                            setLightbox({
                              title: ev.title,
                              images: ev.images,
                              index: imgIdx,
                            })
                          }
                          className={`group/img relative overflow-hidden rounded-xl ring-1 ring-stone-900/10 shadow-[0_18px_40px_-10px_rgba(28,25,23,0.38),0_8px_18px_-6px_rgba(128,24,24,0.16)] hover:shadow-[0_24px_52px_-12px_rgba(28,25,23,0.48),0_12px_24px_-6px_rgba(128,24,24,0.22)] transition-all duration-300 cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#801818] ${
                            isSingle
                              ? 'max-w-2xl w-fit bg-transparent'
                              : 'bg-stone-200 aspect-[3/2] w-full'
                          }`}
                          aria-label={`${ev.title} — चित्र ${imgIdx + 1}`}
                        >
                          <img
                            src={imgSrc}
                            alt={`${ev.title} (${ev.date})`}
                            loading="lazy"
                            decoding="async"
                            className={
                              isSingle
                                ? 'max-h-[480px] w-auto max-w-full h-auto object-contain rounded-xl transition-transform duration-500 group-hover/img:scale-[1.02]'
                                : 'w-full h-full object-cover object-[50%_25%] transition-transform duration-500 group-hover/img:scale-105'
                            }
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </article>
            ))}
          </div>
      </motion.section>

      {/* Horizontal divider rule after matter finishes - Strictly No Boxes */}
      <hr className="editorial-divider" />

      {/* Minimal Fullscreen Photo Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="बंद करें"
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <div
              className="relative max-w-5xl w-full flex items-center justify-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              {lightbox.images.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev
                        ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
                        : null
                    )
                  }
                  aria-label="पिछला चित्र"
                  className="p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              )}

              <img
                src={lightbox.images[lightbox.index]}
                alt={lightbox.title}
                className="max-h-[78vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
              />

              {lightbox.images.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
                    )
                  }
                  aria-label="अगला चित्र"
                  className="p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer shrink-0"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              )}
            </div>

            <div className="mt-4 text-center text-white/90 font-matter-text text-sm sm:text-base">
              <span>{lightbox.title}</span>
              <span className="mx-2 text-white/40">•</span>
              <span className="text-white/75">
                {toDevanagari(lightbox.index + 1)} / {toDevanagari(lightbox.images.length)}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
