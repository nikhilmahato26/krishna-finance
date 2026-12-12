import React from 'react';
import {
  ChevronRight,
  ClipboardCheck,
  FilePenLine,
  Headset,
  MonitorCheck,
} from 'lucide-react';

interface ProcessStep {
  badge: string;
  title: string;
  description: string;
  renderIcon: () => React.ReactNode;
}

const BankSearchIcon = () => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-8 h-8"
    aria-hidden="true"
  >
    <path
      d="M7 14L19 7L31 14H7Z"
      stroke="white"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path
      d="M10 17V26M15.5 17V26M21 17V21M6 27.5H22"
      stroke="white"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <circle cx="27" cy="25" r="5" stroke="#00CFC1" strokeWidth="2.2" />
    <path
      d="M30.8 28.8L34.5 32.5"
      stroke="#00CFC1"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

const RupeeDisbursementIcon = () => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-8 h-8"
    aria-hidden="true"
  >
    <path
      d="M17 9H25L23.5 13H18.5L17 9Z"
      stroke="white"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path
      d="M15.5 15.5C13.5 17.8 13 21.5 14 24.5C15 26.8 18 27.5 21 27.5C24 27.5 27 26.8 28 24.5C29 21.5 28.5 17.8 26.5 15.5C25.2 14 23.2 13.5 21 13.5C18.8 13.5 16.8 14 15.5 15.5Z"
      stroke="white"
      strokeWidth="2"
    />
    <path
      d="M18.5 18H23.5M18.5 20.5H23M18.5 18C20.6 18 21.8 19.1 21.8 20.5C21.8 22 20.5 23 18.5 23L22.5 25.5"
      stroke="#00CFC1"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 29H15L19 31.5H28.5C29.8 31.5 30.8 32.5 30.8 33.7C30.8 34.7 29.9 35.5 28.8 35.5H16.5L11 33.5H8V29Z"
      stroke="white"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const processSteps: ProcessStep[] = [
  {
    badge: 'Step 1',
    title: 'Submit Your Inquiry',
    description: 'Share your loan requirement online, by call or visit us.',
    renderIcon: () => (
      <MonitorCheck className="w-7 h-7 text-white" strokeWidth={1.8} aria-hidden="true" />
    ),
  },
  {
    badge: 'Step 2',
    title: 'Requirement Assessment',
    description: 'Our experts understand your needs and financial profile.',
    renderIcon: () => (
      <Headset className="w-7 h-7 text-white" strokeWidth={1.8} aria-hidden="true" />
    ),
  },
  {
    badge: 'Step 3',
    title: 'Eligibility & Documentation',
    description: 'We check your eligibility and guide you with the required documents.',
    renderIcon: () => (
      <ClipboardCheck className="w-7 h-7 text-white" strokeWidth={1.8} aria-hidden="true" />
    ),
  },
  {
    badge: 'Step 4',
    title: 'Explore Loan Options',
    description: 'We compare suitable loan options from our banking & NBFC partners.',
    renderIcon: () => <BankSearchIcon />,
  },
  {
    badge: 'Step 5',
    title: 'Application & Follow-Up',
    description:
      'We assist you in the loan application and coordinate with the lender for quick processing.',
    renderIcon: () => (
      <FilePenLine className="w-7 h-7 text-white" strokeWidth={1.8} aria-hidden="true" />
    ),
  },
  {
    badge: 'Step 6',
    title: 'Approval & Disbursement',
    description:
      'Once approved, the loan amount is disbursed to your account.',
    renderIcon: () => <RupeeDisbursementIcon />,
  },
];

export const LoanProcessSection: React.FC = () => {
  return (
    <section
      id="loan-process"
      className="py-12 sm:py-16 bg-gradient-to-b from-white to-[#F5F8FA] border-t border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Pill Header matching reference */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span
              aria-hidden="true"
              className="hidden sm:block h-[2px] w-14 md:w-24 bg-gradient-to-r from-transparent to-[#F59E0B]"
            />
            <h2 className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#001E29] via-[#002B36] to-[#001E29] px-7 sm:px-9 py-2.5 shadow-md font-heading text-xl sm:text-2xl lg:text-[28px] font-extrabold text-white tracking-tight">
              <span>How It&nbsp;</span>
              <span className="text-[#FBBF24]">Works?</span>
            </h2>
            <span
              aria-hidden="true"
              className="hidden sm:block h-[2px] w-14 md:w-24 bg-gradient-to-l from-transparent to-[#F59E0B]"
            />
          </div>
          <p className="mt-3 text-sm sm:text-base font-bold text-[#002B36]">
            Get Your Loan in 6 Simple &amp; Transparent Steps.
          </p>
        </div>

        {/* 6-Step Horizontal Cards with Overlapping Circular Medallions & Chevron Arrows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-12 gap-x-4 xl:gap-x-5 pt-4">
          {processSteps.map((step, index) => {
            const isLast = index === processSteps.length - 1;
            return (
              <div key={step.badge} className="relative flex flex-col">
                <article className="relative flex-1 rounded-2xl bg-white border border-[#002B36]/20 shadow-card hover:shadow-elevated hover:border-[#00875F]/50 transition-all px-3.5 pt-11 pb-5 text-center flex flex-col items-center">
                  {/* Overlapping Circular Medallion */}
                  <div className="absolute -top-9 left-1/2 -translate-x-1/2 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-gradient-to-br from-[#003C4B] via-[#002B36] to-[#001821] ring-4 ring-white shadow-lg border border-[#00CFC1]/30">
                    {step.renderIcon()}
                  </div>

                  {/* Gold Step Pill */}
                  <span className="inline-block rounded-full bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#F59E0B] px-4 py-0.5 text-xs font-extrabold text-[#002B36] shadow-xs">
                    {step.badge}
                  </span>

                  {/* Step Title */}
                  <h3 className="mt-2.5 font-heading text-[15px] font-extrabold text-[#002B36] leading-snug">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="mt-2 text-xs leading-relaxed text-[#475467]">
                    {step.description}
                  </p>
                </article>

                {/* Gold Circular Chevron Arrow Between Cards on Desktop */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:flex absolute top-1/2 -right-3.5 xl:-right-4 -translate-y-1/2 z-20 h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] text-[#002B36] shadow-md ring-2 ring-white"
                  >
                    <ChevronRight className="w-4 h-4 stroke-[2.8]" />
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-7 text-center text-[11.5px] text-[#667085]">
          Loan eligibility, interest rates, approval, and disbursement timelines are subject to the respective lender’s assessment.
        </p>
      </div>
    </section>
  );
};
