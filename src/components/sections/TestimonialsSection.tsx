import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  MessageSquareQuote,
  Star,
} from 'lucide-react';
import { getPublishedTestimonials } from '@/config/testimonials';
import { buildDefaultWhatsAppMessage, buildWhatsAppUrl } from '@/utils/whatsapp';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

export const TestimonialsSection: React.FC = () => {
  const testimonials = getPublishedTestimonials();
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const hasMultiple = testimonials.length > 1;
  const active = testimonials[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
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

  return (
    <div className="flex flex-col h-full">
      <div className="text-center mb-5">
        <h2 className="font-heading text-2xl sm:text-[26px] font-extrabold text-[#002B36]">
          Customer Reviews
        </h2>
        <p className="text-sm text-[#667085] mt-1">
          Real Experiences. Real Satisfaction.
        </p>
      </div>

      {testimonials.length > 0 && active ? (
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
                  <div className="flex items-center gap-3.5 mb-4">
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#002B36] text-[#00CFC1] font-heading font-bold text-base"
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
      ) : (
        <div className="flex-1 rounded-2xl bg-white border border-slate-200 shadow-card p-6 flex flex-col justify-between space-y-4">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F]">
              <MessageSquareQuote className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-heading text-base font-bold text-[#002B36]">
                Verified Client Reviews
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#667085]">
                Verified testimonials are published only after direct confirmation
                and permission from our clients. Have you worked with Krishna
                Finance in Junagadh? We welcome your feedback.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <Link
              to="/reviews"
              className="text-xs font-semibold text-[#002B36] hover:text-[#00875F] transition-colors"
            >
              Visit Reviews Page →
            </Link>
            <a
              href={buildWhatsAppUrl(buildDefaultWhatsAppMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F8F3] hover:bg-[#00875F] text-[#00875F] hover:text-white text-xs font-semibold px-3.5 py-2 transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>Share Feedback</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
