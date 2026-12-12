import React from 'react';
import {
  Award,
  CheckCircle2,
  Handshake,
  Headset,
  Layers,
  Percent,
  Zap,
} from 'lucide-react';

const benefits = [
  {
    icon: Layers,
    title: 'Multiple Loan Options',
    description:
      'Explore 11 personal, housing, vehicle, property, machinery, and project finance categories under one roof.',
  },
  {
    icon: Handshake,
    title: 'Hassle-Free Process',
    description:
      'Submit your initial requirement online or via WhatsApp and coordinate smoothly at every stage.',
  },
  {
    icon: Percent,
    title: 'Competitive Interest Rates',
    description:
      'Review and compare indicative terms across multiple participating banks and NBFCs.',
  },
  {
    icon: Award,
    title: 'Trusted & Reliable Partner',
    description:
      'Transparent communication and personalized assistance from our Junagadh consultancy team.',
  },
  {
    icon: Zap,
    title: 'Quick Approval Support',
    description:
      'Prompt enquiry response and guidance to help organize documentation efficiently.*',
  },
  {
    icon: Headset,
    title: 'End-to-End Assistance',
    description:
      'Dedicated support from initial consultation through lender application follow-up.',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-choose-us"
      className="py-12 sm:py-16 bg-white border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
          <div className="flex items-center justify-center gap-3">
            <span className="hidden sm:block h-[2px] w-10 bg-gradient-to-r from-transparent to-[#00875F]" />
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#002B36]">
              Why Choose{' '}
              <span className="text-[#00875F]">Krishna Finance?</span>
            </h2>
            <span className="hidden sm:block h-[2px] w-10 bg-gradient-to-l from-transparent to-[#00875F]" />
          </div>
          <p className="mt-2.5 text-sm sm:text-base text-[#667085]">
            Making financial decisions simpler with transparent guidance and
            personalized support.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-[#F5F8FA]/65 hover:bg-white hover:border-[#00875F]/40 shadow-xs hover:shadow-card p-4 sm:p-6 text-center md:text-left transition-all"
            >
              <span className="mx-auto md:mx-0 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F] mb-3">
                <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="font-heading text-sm sm:text-lg font-bold text-[#002B36] leading-snug">
                {title}
              </h3>
              <p className="hidden sm:block mt-2 text-xs sm:text-sm leading-relaxed text-[#667085]">
                {description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-5 text-center text-[11.5px] text-[#667085] flex items-center justify-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#00875F] shrink-0" aria-hidden="true" />
          <span>
            *Interest rates, processing timelines, and final loan approval remain subject to the respective lender’s criteria.
          </span>
        </p>
      </div>
    </section>
  );
};
