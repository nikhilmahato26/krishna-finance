import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { FAQItem } from '@/types';
import { generalFaqs } from '@/config/faqs';
import { SectionHeading } from '@/components/common/SectionHeading';

interface FAQSectionProps {
  items?: FAQItem[];
  title?: string;
  subtitle?: string;
  eyebrow?: string;
}

export const FAQSection: React.FC<FAQSectionProps> = ({
  items = generalFaqs,
  title = 'Frequently Asked Questions',
  subtitle = 'Clear answers to common questions about our loan enquiry process and EMI calculator.',
  eyebrow = 'Have Questions?',
}) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-14 sm:py-16 bg-white border-t border-slate-100"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          decorated
        />

        <div className="space-y-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-colors ${
                  isOpen
                    ? 'border-[#00875F]/45 bg-[#F5F8FA]/70'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00875F] rounded-xl"
                  >
                    <span className="font-heading text-sm sm:text-base font-bold text-[#002B36]">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#00875F] text-white rotate-45'
                          : 'bg-[#E8F8F3] text-[#00875F]'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 pt-1 text-sm leading-relaxed text-[#475467]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
