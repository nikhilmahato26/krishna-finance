import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Privacy Policy | Krishna Finance"
        description="Privacy Policy explaining how Krishna Finance handles enquiry form inputs, WhatsApp redirection, and third-party services."
        path="/privacy-policy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
      />

      <PageHeader
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        subtitle="How information submitted through our website enquiry forms is handled."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div
            role="note"
            className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-sm text-amber-950"
          >
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Draft Notice:</strong> This Privacy Policy is a structured
              draft reflecting the current website behavior and requires formal
              review and approval by Krishna Finance and legal counsel prior to
              final publication.
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#475467]">
            <section className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-[#002B36]">
                1. Information Collected Through Enquiry Forms
              </h2>
              <p>
                When you choose to complete the Loan Enquiry Form or the DSA
                Partnership Enquiry Form on this website, you voluntarily enter
                basic contact and requirement details (such as your full name,
                mobile number, loan category, estimated loan amount, city, and—for
                DSA enquiries—email address, state, profession, and experience).
              </p>
              <p>
                This website does not request Aadhaar numbers, PAN numbers, bank
                account details, passwords, OTPs, or uploaded financial
                documents through its online enquiry forms.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-[#002B36]">
                2. Purpose of Collecting Information
              </h2>
              <p>
                Your enquiry details are used solely to format your message so
                that you can initiate a direct conversation with Krishna Finance
                regarding your loan enquiry or DSA partnership enquiry.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-[#002B36]">
                3. WhatsApp-Based Enquiry Redirection &amp; Local Handling
              </h2>
              <p>
                Submitting an enquiry form generates a prefilled WhatsApp link
                pointing to Krishna Finance’s official WhatsApp number (
                {businessConfig.phoneDisplay}) and opens WhatsApp in your
                browser or device application. This static website does not
                transmit your enquiry data to a backend application database,
                does not store your personal enquiry inputs in browser
                localStorage, and does not send personal enquiry submissions to
                external analytics platforms.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-[#002B36]">
                4. Third-Party Services
              </h2>
              <p>
                When you choose to initiate a WhatsApp message, call via your
                device dialler, send an email, or open our office location on
                Google Maps, you are interacting with third-party platforms
                (such as WhatsApp LLC / Meta Platforms or Google LLC) governed
                by their own respective privacy policies and terms.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-[#002B36]">
                5. Data Retention &amp; Communication
              </h2>
              <p>
                Any enquiry details you choose to send directly via WhatsApp,
                phone, or email are retained only as part of your direct
                communication with Krishna Finance to respond to your request.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-[#002B36]">
                6. Contact Information &amp; Privacy Requests
              </h2>
              <p>
                For questions or requests regarding your enquiry communications,
                please contact:
              </p>
              <p className="text-[#002B36] font-medium">
                {businessConfig.name}
                <br />
                {businessConfig.address.fullAddress}
                <br />
                Phone: {businessConfig.phoneDisplay}
                <br />
                Email: {businessConfig.email}
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicyPage;
