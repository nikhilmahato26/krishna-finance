import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';

export const TermsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Terms & Conditions | Krishna Finance"
        description="Draft Terms and Conditions governing the use of the Krishna Finance website, EMI calculator, and enquiry tools."
        path="/terms-and-conditions"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms-and-conditions' },
        ]}
      />

      <PageHeader
        eyebrow="Legal Information"
        title="Terms & Conditions"
        subtitle="General terms governing the use of Krishna Finance's website and enquiry services."
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      />

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div
            role="note"
            className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-sm text-amber-950"
          >
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Draft Notice:</strong> These Terms &amp; Conditions are a
              draft prepared for business and legal review before final
              publication.
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#475467]">
            <section className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-[#002B36]">
                1. Role of Krishna Finance
              </h2>
              <p>
                {businessConfig.name} acts as a loan and financial services
                facilitator helping users explore available loan categories and
                initiate enquiries. Krishna Finance does not represent itself as
                a bank unless separately stated with verified documentation.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-[#002B36]">
                2. No Guarantee of Sanction or Terms
              </h2>
              <p>
                Submitting a loan enquiry or DSA partnership enquiry on this
                website does not constitute a formal loan application, sanction,
                approval, or binding partnership agreement. All loan approvals,
                interest rates, fees, documentation requirements, and
                disbursements remain strictly subject to the assessment and
                policies of the respective lending institution.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-[#002B36]">
                3. Illustrative EMI Calculator
              </h2>
              <p>
                The EMI calculator provides illustrative mathematical estimates
                based on user-selected values. It does not represent an official
                repayment schedule, advertised interest rate, or final lending
                offer.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-[#002B36]">
                4. External Platforms
              </h2>
              <p>
                Links opening WhatsApp or Google Maps direct you to third-party
                services outside our direct control. Users should review those
                platforms’ applicable terms before transmitting sensitive
                information.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-[#002B36]">
                5. Contact
              </h2>
              <p>
                Questions regarding these draft terms may be directed to{' '}
                {businessConfig.email} or {businessConfig.phoneDisplay}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
};

export default TermsPage;
