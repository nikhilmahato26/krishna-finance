import React from 'react';
import { AlertTriangle, Info } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';

export const DisclaimerPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Financial Disclaimer | Krishna Finance"
        description="Financial service facilitation disclaimer and EMI illustration notice for Krishna Finance."
        path="/disclaimer"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Disclaimer', path: '/disclaimer' },
        ]}
      />

      <PageHeader
        eyebrow="Regulatory & Service Transparency"
        title="Financial Disclaimer"
        subtitle="Important disclosures regarding loan facilitation, lender terms, and EMI estimates."
        breadcrumbs={[{ label: 'Disclaimer' }]}
      />

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div
            role="note"
            className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-sm text-amber-950"
          >
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Review Notice:</strong> This disclaimer text is prepared
              for formal business and legal review prior to production launch.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F5F8FA] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-[#002B36]">
              <Info className="w-5 h-5 text-[#00875F]" aria-hidden="true" />
              <h2 className="font-heading text-xl font-bold">
                General Financial Services Disclaimer
              </h2>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[#475467]">
              {businessConfig.financialDisclaimer}
            </p>
          </div>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#475467]">
            <h3 className="font-heading text-lg font-bold text-[#002B36]">
              Additional Clarifications
            </h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Krishna Finance facilitates loan enquiries and does not claim
                bank, NBFC, or regulatory license status unless expressly
                documented.
              </li>
              <li>
                General eligibility points and documentation examples provided
                on loan pages are indicative and vary by lending institution.
              </li>
              <li>
                Users are advised never to share OTPs, banking passwords, or
                sensitive credentials through online enquiry forms.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default DisclaimerPage;
