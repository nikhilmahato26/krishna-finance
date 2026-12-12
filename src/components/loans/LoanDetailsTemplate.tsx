import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  HelpCircle,
  Info,
} from 'lucide-react';
import { loanProducts } from '@/config/loanProducts';
import { useLoanEnquiry } from '@/hooks/useLoanEnquiry';
import type { LoanProduct } from '@/types';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { LoanIcon } from '@/components/common/LoanIcon';
import { SEO } from '@/components/common/SEO';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { EMICalculator } from '@/components/calculator/EMICalculator';
import { LoanCard } from '@/components/loans/LoanCard';
import { LoanProcessSection } from '@/components/sections/LoanProcessSection';
import { buildWhatsAppUrl } from '@/utils/whatsapp';

interface LoanDetailsTemplateProps {
  loan: LoanProduct;
}

export const LoanDetailsTemplate: React.FC<LoanDetailsTemplateProps> = ({
  loan,
}) => {
  const { navigateToLoanForm } = useLoanEnquiry();

  const relatedLoans = loan.relatedSlugs
    .map((slug) => loanProducts.find((item) => item.slug === slug))
    .filter((item): item is LoanProduct => Boolean(item));

  const loanDirectWhatsApp = buildWhatsAppUrl(
    `Hello Krishna Finance, I would like to enquire about a ${loan.name}. Please share further details regarding available options and the application process.`
  );

  return (
    <>
      <SEO
        title={loan.seoTitle}
        description={loan.seoDescription}
        keywords={loan.seoKeywords}
        path={`/loans/${loan.slug}`}
        structuredDataType="service"
        serviceName={loan.name}
        serviceDescription={loan.shortDescription}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Loan Services', path: '/loans' },
          { name: loan.name, path: `/loans/${loan.slug}` },
        ]}
      />

      {/* 1. Loan-specific Hero Section */}
      <section className="bg-gradient-to-br from-[#001E29] via-[#002B36] to-[#00232E] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            variant="dark"
            items={[
              { label: 'Loan Services', to: '/loans' },
              { label: loan.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-white/10 border border-[#00CFC1]/30 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#00CFC1]">
                <LoanIcon name={loan.iconName} className="w-4 h-4" />
                <span>Loan Service Overview</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight">
                {loan.name}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                {loan.heroTagline}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigateToLoanForm({ loanType: loan.name })}
                  className="inline-flex items-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-6 py-3.5 shadow-lg transition-colors cursor-pointer"
                >
                  <span>Apply Now for {loan.shortName}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={loanDirectWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#00CFC1]/45 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-6 py-3.5 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#00CFC1]" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-white/5 border border-[#00CFC1]/25 p-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#00CFC1]">
                  Important Notice
                </p>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Krishna Finance facilitates loan enquiries. Interest rates,
                  eligibility criteria, documentation, processing fees, and
                  sanction decisions are determined solely by the respective
                  lending institution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Loan Overview + 3. Common Purposes */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#002B36]">
                Overview of {loan.name}
              </h2>
              <p className="text-base leading-relaxed text-[#475467]">
                {loan.overview}
              </p>
              <div className="rounded-xl bg-[#E8F8F3] border border-[#00875F]/20 p-4 flex items-start gap-3">
                <Info
                  className="w-5 h-5 text-[#00875F] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm text-[#002B36] leading-relaxed">
                  General eligibility considerations and documentation examples
                  below are indicative and may vary depending on the lender and
                  applicant profile.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#F5F8FA] border border-slate-200 p-6 h-full">
                <h3 className="font-heading text-lg font-bold text-[#002B36] mb-4">
                  Common Financing Purposes
                </h3>
                <ul className="space-y-3">
                  {loan.commonPurposes.map((purpose) => (
                    <li key={purpose} className="flex items-start gap-2.5 text-sm text-[#475467]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#00875F] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{purpose}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. General Eligibility Considerations & 5. Possible Documentation */}
      <section className="py-12 bg-[#F5F8FA] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-slate-200 shadow-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F]">
                  <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#002B36]">
                    General Eligibility Considerations
                  </h2>
                  <p className="text-xs text-[#667085]">
                    Subject to the respective lender’s policies
                  </p>
                </div>
              </div>
              <ul className="space-y-2.5 text-sm text-[#475467]">
                {loan.eligibilityConsiderations.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#00875F] font-bold" aria-hidden="true">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 shadow-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F]">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#002B36]">
                    Possible Documentation Requirements
                  </h2>
                  <p className="text-xs text-[#667085]">
                    Indicative examples — final checklist varies by lender
                  </p>
                </div>
              </div>
              <ul className="space-y-2.5 text-sm text-[#475467]">
                {loan.documentationExamples.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <span className="text-[#00875F] font-bold" aria-hidden="true">
                      •
                    </span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Application Enquiry Process */}
      <LoanProcessSection />

      {/* 7. EMI Calculator */}
      <section className="py-12 sm:py-14 bg-white border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#002B36]">
              Estimate Your {loan.shortName} EMI
            </h2>
            <p className="text-sm sm:text-base text-[#667085] mt-1.5">
              Adjust loan amount, illustrative interest rate, and tenure, then
              click “Get This Loan” to carry your amount into the enquiry form.
            </p>
          </div>
          <EMICalculator preselectedLoanType={loan.name} />
        </div>
      </section>

      {/* 8. Frequently Asked Questions + 9. Loan Enquiry CTA */}
      <section className="py-12 sm:py-14 bg-[#F5F8FA] border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-heading text-2xl font-extrabold text-[#002B36]">
              {loan.shortName} FAQs
            </h2>
            <div className="space-y-3">
              {loan.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl bg-white border border-slate-200 p-5"
                >
                  <h3 className="font-heading text-sm sm:text-base font-bold text-[#002B36] flex items-start gap-2">
                    <HelpCircle
                      className="w-4 h-4 text-[#00875F] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475467] pl-6">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-gradient-to-br from-[#002B36] to-[#001E29] text-white p-7 shadow-elevated space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#00CFC1]">
                Ready to Discuss Your Requirement?
              </p>
              <h2 className="font-heading text-2xl font-extrabold">
                Enquire for {loan.name}
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                Click below to preselect {loan.name} in our loan enquiry form
                or connect directly with Krishna Finance via WhatsApp.
              </p>
              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => navigateToLoanForm({ loanType: loan.name })}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-5 py-3.5 transition-colors cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold text-sm px-5 py-3 transition-colors"
                >
                  Contact Junagadh Office
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Related Loan Products */}
      <section className="py-12 sm:py-14 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="font-heading text-2xl font-extrabold text-[#002B36]">
              Related Loan Services
            </h2>
            <Link
              to="/loans"
              className="text-sm font-semibold text-[#00875F] hover:underline"
            >
              View All Loans →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedLoans.map((rel) => (
              <LoanCard key={rel.id} loan={rel} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
