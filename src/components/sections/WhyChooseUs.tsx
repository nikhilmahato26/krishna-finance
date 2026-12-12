import React from 'react';
import {
  Compass,
  FileCheck2,
  Headset,
  Layers,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';

const benefits = [
  {
    icon: FileCheck2,
    title: 'Quick & Easy Enquiry Process',
    description:
      'Submit your loan enquiry in moments via our online form or directly on WhatsApp without complex upfront steps.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Communication',
    description:
      'Discuss lender terms, eligibility considerations, and documentation expectations clearly at every stage.',
  },
  {
    icon: Layers,
    title: 'Multiple Loan Options',
    description:
      'Explore 11 personal, housing, vehicle, property, machinery, and project finance categories under one roof.',
  },
  {
    icon: Compass,
    title: 'Expert Guidance',
    description:
      'Receive structured assistance to align your requirement with appropriate financing avenues.',
  },
  {
    icon: Headset,
    title: 'Dedicated Support',
    description:
      'Connect directly with Krishna Finance in Junagadh by phone, WhatsApp, email, or an in-office visit.',
  },
  {
    icon: UserCheck,
    title: 'Personalized Financial Requirements',
    description:
      'Every household and enterprise has distinct needs — we discuss options tailored to your stated goals.',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-choose-us"
      className="py-14 sm:py-16 bg-white border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Krishna Finance"
          title="Making Financial Decisions Simpler"
          subtitle="Clear guidance and convenient loan enquiry support built around transparency."
          decorated
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white hover:border-[#00875F]/40 shadow-card p-6 transition-colors"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F] mb-4">
                <Icon className="w-6 h-6" strokeWidth={1.8} aria-hidden="true" />
              </span>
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
