import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { getPublishedTestimonials } from '@/config/testimonials';

const ReviewerAvatar: React.FC<{ initials: string; index: number }> = ({
  initials,
  index,
}) => {
  const accentPalette = ['#00875F', '#002B36', '#0B6E75'];
  const bg = accentPalette[index % accentPalette.length];

  return (
    <div
      aria-hidden="true"
      className="relative h-14 w-14 shrink-0 rounded-full overflow-hidden border-2 border-[#00CFC1]/40 shadow-sm flex items-center justify-center"
      style={{ backgroundColor: bg }}
    >
      <svg
        viewBox="0 0 64 64"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="32" cy="23" r="10.5" fill="#E8F8F3" fillOpacity="0.92" />
        <path
          d="M14 56C14 44.954 22.059 36 32 36C41.941 36 50 44.954 50 56"
          fill="#E8F8F3"
          fillOpacity="0.92"
        />
      </svg>
      <span className="sr-only">{initials}</span>
    </div>
  );
};

interface TestimonialsSectionProps {
  heading?: string;
  subtitle?: string;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  heading = 'What Our Customers Say',
  subtitle = 'Real Experiences. Real Satisfaction.',
}) => {
  const testimonials = getPublishedTestimonials();
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const hasMultiple = testimonials.length > 1;
  const active = testimonials[activeIndex] ?? testimonials[0];

  const handlePrev = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!hasMultiple || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta > 40) handlePrev();
    if (delta < -40) handleNext();
    touchStartX.current = null;
  };

  if (!active) return null;

  return (
    <div className="flex flex-col h-full">
      <div className="text-center mb-5">
        <div className="flex items-center justify-center gap-3">
          <span className="hidden sm:block h-[2px] w-8 bg-gradient-to-r from-transparent to-[#00875F]" />
          <h2 className="font-heading text-2xl sm:text-[26px] font-extrabold text-[#002B36]">
            {heading}
          </h2>
          <span className="hidden sm:block h-[2px] w-8 bg-gradient-to-l from-transparent to-[#00875F]" />
        </div>
        <p className="text-sm text-[#667085] mt-1">{subtitle}</p>
      </div>

      <div
        className="relative flex-1 flex flex-col justify-center"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative flex items-center gap-2 sm:gap-3">
          {hasMultiple && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous customer review"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#002B36] hover:bg-[#E8F8F3] hover:text-[#00875F] hover:border-[#00875F]/40 transition-colors shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00875F]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.22 }}
                aria-live="polite"
                className="relative rounded-2xl bg-white border border-slate-200 shadow-card p-5 sm:p-6"
              >
                <Quote
                  className="absolute top-4 right-5 w-7 h-7 text-[#E8F8F3] fill-[#E8F8F3]"
                  aria-hidden="true"
                />

                <div className="flex items-center gap-3.5 mb-3.5">
                  <ReviewerAvatar
                    initials={active.initials}
                    index={activeIndex}
                  />
                  <div>
                    <h3 className="font-heading font-bold text-base text-[#002B36]">
                      {active.name}
                    </h3>
                    <div
                      className="flex items-center gap-0.5 mt-0.5"
                      aria-label={`${active.rating} out of 5 stars`}
                    >
                      {Array.from({ length: active.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    {active.location && (
                      <p className="text-[11px] font-medium text-[#667085] mt-0.5">
                        {active.location}
                      </p>
                    )}
                  </div>
                </div>

                <blockquote className="text-sm sm:text-[15px] leading-relaxed text-[#475467]">
                  “{active.review}”
                </blockquote>
              </motion.article>
            </AnimatePresence>
          </div>

          {hasMultiple && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next customer review"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#002B36] hover:bg-[#E8F8F3] hover:text-[#00875F] hover:border-[#00875F]/40 transition-colors shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00875F]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {hasMultiple && (
          <div className="mt-4 flex flex-col items-center gap-2">
            <div
              className="flex flex-wrap items-center justify-center gap-1.5 max-w-xs"
              role="tablist"
              aria-label="Select testimonial"
            >
              {testimonials.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View review by ${item.name}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-5 bg-[#00875F]'
                      : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
            <p className="text-[11px] font-semibold text-[#667085] tabular-nums">
              {activeIndex + 1} / {testimonials.length}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
