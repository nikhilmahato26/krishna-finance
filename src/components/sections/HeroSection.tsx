import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Calculator,
  Handshake,
  Headset,
  Layers,
  ShieldCheck,
  UserCheck,
  Users,
  UsersRound,
  Zap,
} from 'lucide-react';
import heroConsultantImg from '@/assets/images/hero-consultant.webp';
import { businessConfig } from '@/config/business';
import { statisticsConfig } from '@/config/statistics';
import { useLoanEnquiry } from '@/hooks/useLoanEnquiry';

const rightBenefits = [
  {
    icon: Zap,
    label: 'Quick & Easy Process',
  },
  {
    icon: ShieldCheck,
    label: 'Transparent & Reliable',
  },
  {
    icon: Layers,
    label: 'Multiple Loan Options',
  },
  {
    icon: Headset,
    label: 'Dedicated Support',
  },
];

const compactFeatures = [
  {
    icon: Handshake,
    label: 'Trusted Partner',
  },
  {
    icon: Zap,
    label: 'Fast Process',
  },
  {
    icon: Users,
    label: 'Expert Guidance',
  },
];

const statIconLookup = {
  UsersRound,
  Handshake,
  Award,
  UserCheck,
};

export const HeroSection: React.FC = () => {
  const { navigateToLoanForm, navigateToEMICalculator } = useLoanEnquiry();
  const visibleStats = statisticsConfig.filter((s) => s.verified);

  return (
    <section
      aria-label="Hero Overview"
      className="relative overflow-hidden bg-gradient-to-br from-[#001E29] via-[#002B36] to-[#00232E] text-white"
    >
      {/* Subtle diagonal teal graphic beams inspired by the reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 left-[36%] h-[145%] w-40 -skew-x-[22deg] bg-gradient-to-b from-[#00CFC1]/15 via-[#00875F]/15 to-transparent" />
        <div className="absolute -top-24 left-[48%] h-[145%] w-72 -skew-x-[22deg] bg-gradient-to-b from-[#00875F]/12 via-[#00CFC1]/8 to-transparent" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#00CFC1]/5 blur-3xl" />
      </div>

      {/* MOBILE HERO (Matches mobile reference UI: side-by-side headline + consultant + 4-stat bar) */}
      <div className="relative lg:hidden">
        <div className="px-4 pt-5 pb-4 grid grid-cols-12 gap-2 items-end">
          <div className="col-span-7 space-y-2 pb-2">
            <p className="text-[11px] font-bold tracking-wide text-slate-200 leading-tight">
              Your Trusted Partner for
            </p>
            <h1 className="font-heading text-[22px] sm:text-2xl font-extrabold leading-[1.12] text-white">
              Complete{' '}
              <span className="text-[#00CFC1] block">
                Loan &amp; Financial Solutions
              </span>
            </h1>
            <p className="text-[11.5px] sm:text-xs text-slate-200 leading-snug">
              All Types of Loans &amp; Financial Services Under One Roof.
            </p>
            <div className="pt-1 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => navigateToLoanForm()}
                className="inline-flex items-center gap-1 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-xs px-3.5 py-2 shadow-md transition-colors cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={navigateToEMICalculator}
                className="inline-flex items-center gap-1 rounded-full border border-[#00CFC1]/45 bg-white/10 text-white font-semibold text-xs px-3 py-2 transition-colors cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5 text-[#00CFC1]" aria-hidden="true" />
                <span>EMI</span>
              </button>
            </div>
          </div>

          <div className="col-span-5 flex justify-end self-end">
            <div className="relative w-full max-w-[165px] rounded-xl overflow-hidden bg-[#00222E]/60">
              <img
                src={heroConsultantImg}
                alt="Financial consultant guidance at Krishna Finance"
                width={864}
                height={1152}
                fetchPriority="high"
                className="w-full h-auto object-cover object-top block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,#001E29_100%)]"
              />
            </div>
          </div>
        </div>

        {/* Mobile Hero Integrated 4-Stat Bar */}
        {visibleStats.length > 0 && (
          <div className="border-t border-white/15 bg-[#001822]/90 px-2 py-3">
            <div className="grid grid-cols-4 divide-x divide-white/15">
              {visibleStats.map((stat) => {
                const Icon = statIconLookup[stat.iconName];
                return (
                  <div
                    key={stat.id}
                    className="flex flex-col items-center text-center px-1"
                  >
                    <Icon
                      className="w-4 h-4 text-[#00CFC1] mb-1"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="font-heading text-[13px] sm:text-sm font-extrabold text-white leading-tight tabular-nums">
                      {stat.displayValue}
                    </span>
                    <span className="text-[9.5px] sm:text-[10.5px] text-slate-300 leading-tight mt-0.5">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* DESKTOP HERO (3-Column Composition matching Desktop Reference) */}
      <div className="hidden lg:block relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14">
        <div className="grid grid-cols-12 gap-6 items-center">
          {/* Left Column: Main Marketing Content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="col-span-5 text-left space-y-5 z-10"
          >
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-[#00CFC1]/30 px-3.5 py-1 text-xs font-bold tracking-[0.16em] uppercase text-[#00CFC1]">
              {businessConfig.marketingTagline}
            </p>

            <h1 className="font-heading text-[44px] xl:text-[48px] font-extrabold leading-[1.12] tracking-tight text-white">
              Get the Right{' '}
              <span className="block text-[#00CFC1]">Loan Solution</span>{' '}
              for Your Goals
            </h1>

            <p className="text-lg text-slate-200 max-w-lg leading-relaxed">
              Complete Loan &amp; Financial Services Under One Roof.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigateToLoanForm()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-[15px] px-6 py-3.5 shadow-lg shadow-[#00875F]/25 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CFC1]"
              >
                <span>Apply for a Loan</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={navigateToEMICalculator}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#00CFC1]/45 bg-white/5 hover:bg-white/10 text-white font-semibold text-[15px] px-6 py-3.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CFC1]"
              >
                <Calculator className="w-4 h-4 text-[#00CFC1]" aria-hidden="true" />
                <span>Calculate EMI</span>
              </button>
            </div>

            <div className="pt-3 grid grid-cols-3 gap-3 max-w-md border-t border-white/10">
              {compactFeatures.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-start gap-1.5 pt-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 border border-[#00CFC1]/25 text-[#00CFC1]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-slate-200 leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Center Column: Professional Indian Financial Consultant Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            className="col-span-4 flex justify-center items-end relative"
          >
            <div className="relative w-full max-w-[320px] mx-auto">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#00875F]/25 via-[#00CFC1]/20 to-transparent blur-2xl"
              />
              <div className="relative rounded-2xl overflow-hidden bg-[#00222E]/80 shadow-2xl">
                <img
                  src={heroConsultantImg}
                  alt="Professional financial consultation services at Krishna Finance"
                  width={864}
                  height={1152}
                  fetchPriority="high"
                  className="w-full h-auto object-cover object-top block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,#001E29_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#001E29] via-[#001E29]/55 to-transparent"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Financial Service Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.15, ease: 'easeOut' }}
            className="col-span-3"
          >
            <ul aria-label="Service Highlights" className="grid grid-cols-1 gap-3.5">
              {rightBenefits.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-[#00CFC1]/20 px-4 py-3 transition-colors"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#002B36] border border-[#00CFC1]/45 text-[#00CFC1] shadow-inner">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-white">{label}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
