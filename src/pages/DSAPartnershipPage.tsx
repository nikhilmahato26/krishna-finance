import React from 'react';
import {
  Briefcase,
  CheckCircle2,
  Handshake,
  Headset,
  Layers,
  TrendingUp,
} from 'lucide-react';
import { dsaFaqs } from '@/config/faqs';
import { loanProducts } from '@/config/loanProducts';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { LoanIcon } from '@/components/common/LoanIcon';
import { DSAPartnershipForm } from '@/components/forms/DSAPartnershipForm';
import { FAQSection } from '@/components/sections/FAQSection';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import {
  buildDSAPartnershipDirectMessage,
  buildWhatsAppUrl,
} from '@/utils/whatsapp';

const partnershipHighlights = [
  {
    icon: Handshake,
    title: 'Direct Partnership',
    description:
      'Work directly with Krishna Finance to discuss loan enquiries and coordinate documentation support.',
  },
  {
    icon: Layers,
    title: 'Multiple Loan Products',
    description:
      'Offer clients access to discussions across 11 loan categories from personal and housing to machinery and project finance.',
  },
  {
    icon: Headset,
    title: 'Dedicated Support',
    description:
      'Receive responsive guidance from our Junagadh desk throughout the enquiry and coordination stages.',
  },
  {
    icon: TrendingUp,
    title: 'Business Growth',
    description:
      'Expand your service portfolio if you work with homeowners, salaried professionals, traders, or enterprises.',
  },
];

const suitableProfiles = [
  'Chartered Accountants (CAs) & Tax Consultants',
  'Real Estate Consultants & Property Advisors',
  'Insurance & Investment Advisors',
  'Accountants & Financial Consultants',
  'Business & MSME Consultants',
  'Aspiring Direct Sales Associates',
];

const onboardingSteps = [
  {
    step: '01',
    title: 'Submit Partnership Enquiry',
    text: 'Share your basic contact details, city, profession, and experience via the form or WhatsApp.',
  },
  {
    step: '02',
    title: 'Initial Discussion',
    text: 'Discuss available product categories, coordination workflow, and partnership expectations with our team.',
  },
  {
    step: '03',
    title: 'Onboarding Review',
    text: 'Complete verification and review applicable terms before commencing referral or facilitation activity.',
  },
];

export const DSAPartnershipPage: React.FC = () => {
  const quickWhatsappUrl = buildWhatsAppUrl(buildDSAPartnershipDirectMessage());

  return (
    <>
      <SEO
        title="Direct DSA Partnership | Grow Your Business with Krishna Finance"
        description="Join Krishna Finance as a Direct DSA Partner in Gujarat. Explore multi-product loan facilitation opportunities and submit your DSA partnership enquiry."
        keywords={[
          'DSA partnership Gujarat',
          'Direct DSA partner Junagadh',
          'Loan DSA registration enquiry',
          'Krishna Finance DSA',
        ]}
        path="/dsa-partnership"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'DSA Partnership', path: '/dsa-partnership' },
        ]}
      />

      <PageHeader
        eyebrow="Partner With Krishna Finance"
        title="Grow Your Business with Krishna Finance"
        subtitle="Explore Direct DSA Partnership opportunities with access to multiple loan categories and dedicated coordination support."
        breadcrumbs={[{ label: 'DSA Partnership' }]}
      />

      {/* Partnership Overview & Benefits */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#002B36]">
                Partnership Overview
              </h2>
              <p className="text-base leading-relaxed text-[#475467]">
                Krishna Finance collaborates with financial professionals,
                advisors, consultants, and aspiring partners across Gujarat who
                want to assist their network with structured loan enquiries.
                Discuss partnership terms directly with our team before
                onboarding.
              </p>

              <a
                href={quickWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-6 py-3 shadow-sm transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Connect on WhatsApp Immediately</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {partnershipHighlights.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-200 bg-[#F5F8FA]/70 p-4 space-y-1.5"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E8F8F3] text-[#00875F]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-sm font-bold text-[#002B36]">
                    {title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#667085]">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            {/* Who Can Partner */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-card p-6">
              <h3 className="font-heading text-lg font-bold text-[#002B36] flex items-center gap-2 mb-4">
                <Briefcase className="w-5 h-5 text-[#00875F]" aria-hidden="true" />
                <span>Suitable For Professionals Including</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#475467]">
                {suitableProfiles.map((profile) => (
                  <li key={profile} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#00875F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{profile}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Multiple Loan Opportunities */}
            <div>
              <h3 className="font-heading text-lg font-bold text-[#002B36] mb-3">
                Loan Categories Available to Discuss
              </h3>
              <div className="flex flex-wrap gap-2">
                {loanProducts.map((loan) => (
                  <span
                    key={loan.id}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F8F3] border border-[#00875F]/20 px-3 py-1.5 text-xs font-semibold text-[#002B36]"
                  >
                    <LoanIcon name={loan.iconName} className="w-3.5 h-3.5 text-[#00875F]" />
                    <span>{loan.shortName}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: DSA Partnership Form */}
          <div className="lg:col-span-6">
            <DSAPartnershipForm />
          </div>
        </div>
      </section>

      {/* Enquiry Process */}
      <section className="py-12 bg-[#F5F8FA] border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#002B36] text-center mb-8">
            Partnership Enquiry Steps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {onboardingSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl bg-white border border-slate-200 shadow-card p-6"
              >
                <span className="font-heading text-2xl font-extrabold text-[#00875F] tabular-nums">
                  {s.step}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#002B36]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                  {s.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        eyebrow="DSA Partnership FAQs"
        title="Frequently Asked Questions"
        subtitle="Common questions about partnering with Krishna Finance."
        items={dsaFaqs}
      />
    </>
  );
};

export default DSAPartnershipPage;
