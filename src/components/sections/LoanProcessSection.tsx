import React from 'react';
import {
  ClipboardList,
  FileSearch,
  MessageSquareMore,
  Send,
} from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';

const steps = [
  {
    stepNumber: '01',
    icon: ClipboardList,
    title: 'Share Your Requirement',
    description:
      'Tell us the type of loan you are looking for and your preferred loan amount.',
  },
  {
    stepNumber: '02',
    icon: MessageSquareMore,
    title: 'Discuss Your Options',
    description:
      'Connect with Krishna Finance to discuss available financing options.',
  },
  {
    stepNumber: '03',
    icon: FileSearch,
    title: 'Review Lender Requirements',
    description:
      'Understand the eligibility, documentation and terms applicable to the respective lender.',
  },
  {
    stepNumber: '04',
    icon: Send,
    title: 'Proceed with the Application',
    description:
      "Continue with the application process according to the lender's requirements.",
  },
];

export const LoanProcessSection: React.FC = () => {
  return (
    <section
      id="loan-process"
      className="py-14 sm:py-16 bg-[#F5F8FA] border-t border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="How the Loan Enquiry Process Works"
          subtitle="A simple four-step enquiry journey. Final approval and disbursement are subject to lender assessment."
          decorated
        />

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Connecting line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#00875F]/20 via-[#00CFC1]/50 to-[#00875F]/20"
          />

          {steps.map(({ stepNumber, icon: Icon, title, description }) => (
            <div
              key={stepNumber}
              className="relative z-10 rounded-2xl bg-white border border-slate-200 shadow-card p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#002B36] text-[#00CFC1] shadow-sm">
                  <Icon className="w-6 h-6" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="font-heading text-2xl font-extrabold text-[#00875F]/25 tabular-nums">
                  {stepNumber}
                </span>
              </div>
              <h3 className="font-heading text-lg font-bold text-[#002B36]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
