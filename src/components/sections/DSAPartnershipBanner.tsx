import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Handshake,
  Headset,
  IndianRupee,
  Layers,
  TrendingUp,
} from 'lucide-react';
import {
  buildDSAPartnershipDirectMessage,
  buildWhatsAppUrl,
} from '@/utils/whatsapp';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

const idealForLeft = [
  'Advocates',
  'Real Estate Developers',
  'Property Brokers',
  'Investment Advisors',
  'Accountants',
];

const idealForRight = [
  "CA's",
  'Tax Consultants',
  'Insurance Agents',
  'Business Consultants',
  '& Others',
];

const dsaDesktopBenefits = [
  {
    title: 'Direct Partnership',
    detail: 'Work with us directly',
  },
  {
    title: 'Multiple Loan Products',
    detail: 'Wide range of solutions',
  },
  {
    title: 'Dedicated Support',
    detail: 'End-to-end assistance',
  },
  {
    title: 'Business Growth',
    detail: 'Expand your business',
  },
];

const dsaFourPillars = [
  {
    icon: IndianRupee,
    label: 'High Commission',
  },
  {
    icon: Layers,
    label: 'Multiple Loan Products',
  },
  {
    icon: Headset,
    label: 'Dedicated Partner Support',
  },
  {
    icon: TrendingUp,
    label: 'Grow Your Business',
  },
];

export const DSAPartnershipBanner: React.FC = () => {
  const directWhatsappUrl = buildWhatsAppUrl(buildDSAPartnershipDirectMessage());

  return (
    <section
      aria-label="Direct DSA Partnership"
      className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-elevated bg-white">
          {/* Top Dark Navy-Teal Banner */}
          <div className="relative bg-gradient-to-r from-[#001E29] via-[#002B36] to-[#00232E] text-white px-5 py-7 sm:px-8 lg:px-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#00CFC1]/10 blur-3xl"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left: Hexagonal Handshake Emblem */}
              <div className="lg:col-span-2 flex items-center justify-between lg:justify-start gap-4">
                <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center shrink-0">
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
                      strokeOpacity="0.75"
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
                    className="relative z-10 w-9 h-9 sm:w-10 sm:h-10 text-[#00CFC1]"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </div>

                {/* Mobile Rising Gold Coins & Growth Arrow Illustration */}
                <div className="lg:hidden">
                  <svg
                    width="96"
                    height="68"
                    viewBox="0 0 110 76"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 42L44 26L62 34L94 10"
                      stroke="#22C55E"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M82 9H96V23"
                      stroke="#22C55E"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect x="20" y="54" width="22" height="16" rx="4" fill="#EAB308" />
                    <ellipse cx="31" cy="54" rx="11" ry="3.5" fill="#FDE047" />
                    <rect x="47" y="44" width="22" height="26" rx="4" fill="#CA8A04" />
                    <ellipse cx="58" cy="44" rx="11" ry="3.5" fill="#FDE047" />
                    <rect x="74" y="34" width="22" height="36" rx="4" fill="#EAB308" />
                    <ellipse cx="85" cy="34" rx="11" ry="3.5" fill="#FEF08A" />
                  </svg>
                </div>
              </div>

              {/* Center: Heading, Commission Pill & Description */}
              <div className="lg:col-span-6 space-y-3 text-center lg:text-left">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#00CFC1]">
                  Partner With Krishna Finance
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Become a Direct Loan DSA Partner
                </h2>

                <div className="inline-block rounded-lg bg-gradient-to-r from-[#003F4E] to-[#002B36] border border-amber-400/50 px-3.5 py-2">
                  <p className="text-xs sm:text-sm font-bold text-amber-300">
                    Earn Attractive Commission on Every Successful Loan Approval.
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Join Krishna Finance as a Direct DSA Partner and explore
                  business opportunities with access to multiple loan products
                  and dedicated support.
                </p>
              </div>

              {/* Right: Desktop 4-item list + Growth Graphic */}
              <div className="hidden lg:block lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-7 space-y-2.5">
                {dsaDesktopBenefits.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#00CFC1] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-xs xl:text-sm leading-snug">
                      <span className="font-bold text-white">{benefit.title}</span>{' '}
                      <span className="text-slate-300">({benefit.detail})</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Ideal For Card + 4 Pillars + Direct WhatsApp CTA */}
          <div className="px-5 py-6 sm:px-8 lg:px-10 bg-white space-y-6">
            {/* Ideal For Box matching mobile reference */}
            <div className="relative rounded-2xl border border-slate-200 bg-[#F5F8FA]/80 px-4 sm:px-6 pt-6 pb-5">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <span className="inline-block rounded-full bg-amber-400 px-5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#002B36] shadow-xs">
                  Ideal For
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-3 gap-y-2.5 pt-1">
                {idealForLeft.map((profession, idx) => (
                  <React.Fragment key={profession}>
                    <div className="flex items-center gap-1.5 sm:gap-2 text-[11.5px] sm:text-[13px] font-semibold text-[#002B36]">
                      <CheckCircle2
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00875F] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{profession}</span>
                    </div>
                    <div className="lg:hidden flex items-center gap-1.5 sm:gap-2 text-[11.5px] sm:text-[13px] font-semibold text-[#002B36]">
                      <CheckCircle2
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00875F] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{idealForRight[idx]}</span>
                    </div>
                  </React.Fragment>
                ))}
                {idealForRight.map((profession) => (
                  <div
                    key={profession}
                    className="hidden lg:flex items-center gap-2 text-[13px] font-semibold text-[#002B36]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#00875F] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{profession}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Icon Pillars + CTA */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {dsaFourPillars.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center text-center rounded-xl border border-slate-100 bg-[#F5F8FA]/70 px-2 py-3"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E8F8F3] text-[#00875F] mb-1.5">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold text-[#002B36] leading-tight">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-end gap-3">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-6 py-3.5 shadow-md shadow-[#00875F]/20 transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Apply for DSA Partnership</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <Link
                  to="/dsa-partnership"
                  className="text-xs sm:text-sm font-bold text-[#002B36] hover:text-[#00875F] transition-colors whitespace-nowrap"
                >
                  Full DSA Enquiry Form →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
