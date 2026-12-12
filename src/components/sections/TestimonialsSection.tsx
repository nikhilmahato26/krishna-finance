import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { getPublishedTestimonials } from '@/config/testimonials';

export const TestimonialsSection: React.FC = () => {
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
            What Our Customers Say
          </h2>
          <span className="hidden sm:block h-[2px] w-8 bg-gradient-to-l from-transparent to-[#00875F]" />
        </div>
        <p className="text-sm text-[#667085] mt-1">
          Real Experiences. Real Satisfaction.
        </p>
      </div>

      <div
        className="relative flex-1 flex flex-col justify-between"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative flex items-center gap-2">
          {hasMultiple && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous customer review"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#002B36] hover:bg-[#E8F8F3] hover:text-[#00875F] transition-colors shadow-xs cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl bg-white border border-slate-200 shadow-card p-6"
              >
                <div className="flex items-center gap-3.5 mb-3.5">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#002B36] to-[#00875F] text-white font-heading font-bold text-base shadow-xs"
                  >
                    {active.initials}
                  </div>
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
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#002B36] hover:bg-[#E8F8F3] hover:text-[#00875F] transition-colors shadow-xs cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {hasMultiple && (
          <div
            className="flex items-center justify-center gap-2 mt-4"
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
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-6 bg-[#00875F]'
                    : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
