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
import heroBgImg from '@/assets/images/hero-bg.webp';
import { businessConfig } from '@/config/business';
import { statisticsConfig } from '@/config/statistics';
import { useLoanEnquiry } from '@/hooks/useLoanEnquiry';

const heroBenefits = [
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
      className="relative overflow-hidden bg-[#001E29] text-white"
    >
      {/* Full-Width Background Image spanning entire Hero */}
      <img
        src={heroBgImg}
        alt=""
        aria-hidden="true"
        width={987}
        height={1024}
        fetchPriority="high"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-[78%_16%] sm:object-[72%_20%] lg:object-[center_24%]"
      />

      {/* Directional Deep Navy-Teal Contrast Scrim (preserves full background visibility while ensuring sharp text contrast) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#001E29]/95 via-[#002B36]/80 to-[#001E29]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#001E29]/85 via-transparent to-[#001E29]/45"
      />

      {/* MOBILE HERO */}
      <div className="relative z-10 lg:hidden">
        <div className="px-4 pt-7 pb-6">
          <div className="max-w-[70%] sm:max-w-[62%] space-y-2.5">
            <p className="inline-block rounded-full bg-[#002B36]/80 border border-[#00CFC1]/35 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#00CFC1]">
              Your Trusted Partner
            </p>
            <h1 className="font-heading text-[24px] sm:text-3xl font-extrabold leading-[1.12] text-white drop-shadow-sm">
              Complete{' '}
              <span className="text-[#00CFC1] block">
                Loan &amp; Financial Solutions
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-100 leading-snug">
              All Types of Loans &amp; Financial Services Under One Roof.
            </p>

            <div className="pt-1.5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => navigateToLoanForm()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-xs px-4 py-2.5 shadow-md transition-colors cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={navigateToEMICalculator}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#00CFC1]/55 bg-[#001E29]/75 backdrop-blur-sm text-white font-semibold text-xs px-3.5 py-2.5 transition-colors cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5 text-[#00CFC1]" aria-hidden="true" />
                <span>Calculate EMI</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Hero Integrated 4-Stat Bar */}
        {visibleStats.length > 0 && (
          <div className="border-t border-white/15 bg-[#001822]/90 backdrop-blur-sm px-2 py-3">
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
                    <span className="text-[9.5px] sm:text-[10.5px] text-slate-200 leading-tight mt-0.5">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* DESKTOP HERO */}
      <div className="hidden lg:block relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16">
        <div className="grid grid-cols-12 gap-6 items-center">
          {/* Left Content over full-bleed background */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="col-span-7 xl:col-span-6 text-left space-y-5"
          >
            <p className="inline-flex items-center gap-2 rounded-full bg-[#001E29]/75 backdrop-blur-sm border border-[#00CFC1]/35 px-3.5 py-1 text-xs font-bold tracking-[0.16em] uppercase text-[#00CFC1]">
              {businessConfig.marketingTagline}
            </p>

            <h1 className="font-heading text-[44px] xl:text-[50px] font-extrabold leading-[1.1] tracking-tight text-white drop-shadow-sm">
              Get the Right{' '}
              <span className="block text-[#00CFC1]">Loan Solution</span>{' '}
              for Your Goals
            </h1>

            <p className="text-lg text-slate-100 max-w-lg leading-relaxed">
              Complete Loan &amp; Financial Services Under One Roof.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigateToLoanForm()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-[15px] px-6 py-3.5 shadow-lg shadow-[#00875F]/30 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CFC1]"
              >
                <span>Apply for a Loan</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={navigateToEMICalculator}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#00CFC1]/55 bg-[#001E29]/65 backdrop-blur-sm hover:bg-[#002B36]/85 text-white font-semibold text-[15px] px-6 py-3.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CFC1]"
              >
                <Calculator className="w-4 h-4 text-[#00CFC1]" aria-hidden="true" />
                <span>Calculate EMI</span>
              </button>
            </div>

            <div className="pt-3 grid grid-cols-3 gap-3 max-w-md border-t border-white/15">
              {compactFeatures.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2.5 pt-2">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#001E29]/75 border border-[#00CFC1]/30 text-[#00CFC1]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-slate-100 leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right open visual space keeping the background consultant & loan props clearly visible */}
          <div className="col-span-5 xl:col-span-6" aria-hidden="true" />
        </div>

        {/* Bottom Benefits Strip inside Hero */}
        <div className="mt-8 grid grid-cols-4 gap-3.5">
          {heroBenefits.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl bg-[#001E29]/80 backdrop-blur-sm border border-[#00CFC1]/25 px-4 py-3 shadow-sm"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#002B36] border border-[#00CFC1]/45 text-[#00CFC1]">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-xs xl:text-sm font-semibold text-white">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
