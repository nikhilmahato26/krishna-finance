import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Handshake } from 'lucide-react';
import {
  buildDSAPartnershipDirectMessage,
  buildWhatsAppUrl,
} from '@/utils/whatsapp';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

const dsaBenefits = [
  {
    title: 'Direct Partnership',
    detail: 'Work with us directly.',
  },
  {
    title: 'Multiple Loan Products',
    detail: 'Explore a wide range of financial solutions.',
  },
  {
    title: 'Dedicated Support',
    detail: 'Discuss assistance throughout the partnership process.',
  },
  {
    title: 'Business Growth',
    detail: 'Explore opportunities to expand your business.',
  },
];

export const DSAPartnershipBanner: React.FC = () => {
  const directWhatsappUrl = buildWhatsAppUrl(buildDSAPartnershipDirectMessage());

  return (
    <section
      aria-label="Direct DSA Partnership"
      className="py-4 sm:py-6 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0.96, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.35 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#001E29] via-[#002B36] to-[#00232E] text-white shadow-elevated px-6 py-8 sm:px-8 lg:px-10"
        >
          {/* Subtle decorative accent lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#00CFC1]/10 blur-3xl"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Hexagonal Emblem */}
            <div className="lg:col-span-2 flex justify-center lg:justify-start">
              <div className="relative flex h-28 w-28 items-center justify-center">
                <svg
                  viewBox="0 0 120 120"
                  className="absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <polygon
                    points="60,6 108,33 108,87 60,114 12,87 12,33"
                    fill="#002B36"
                    stroke="#00CFC1"
                    strokeWidth="3"
                    strokeOpacity="0.7"
                  />
                  <polygon
                    points="60,14 101,37.5 101,82.5 60,106 19,82.5 19,37.5"
                    fill="#00875F"
                    fillOpacity="0.18"
                    stroke="#00CFC1"
                    strokeWidth="1"
                    strokeOpacity="0.3"
                  />
                </svg>
                <Handshake
                  className="relative z-10 w-12 h-12 text-[#00CFC1]"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Center: Partnership Pitch & CTAs */}
            <div className="lg:col-span-5 text-center lg:text-left space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#00CFC1]">
                Partner With Krishna Finance
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Become a Direct DSA Partner
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                Join Krishna Finance as a Direct DSA Partner and explore business
                opportunities with access to multiple loan products and dedicated
                support.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-6 py-3 shadow-lg shadow-[#00875F]/25 transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Apply for DSA Partnership</span>
                </a>

                <Link
                  to="/dsa-partnership"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00CFC1] hover:text-white transition-colors"
                >
                  <span>Full Partnership Form</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right: Benefits Checklist */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {dsaBenefits.map((benefit) => (
                  <li key={benefit.title} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#00CFC1] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-sm leading-snug">
                      <span className="font-bold text-white">
                        {benefit.title}{' '}
                      </span>
                      <span className="text-slate-300">({benefit.detail})</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
