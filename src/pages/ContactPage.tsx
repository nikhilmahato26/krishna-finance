import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { ContactSection } from '@/components/sections/ContactSection';
import { LoanApplicationForm } from '@/components/forms/LoanApplicationForm';

export const ContactPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Contact Us | Krishna Finance - Junagadh, Gujarat"
        description="Contact Krishna Finance in Junagadh, Gujarat by phone (+91 99259 92507), WhatsApp, email, or visit 118, First Floor, Star Platinum Complex, Near Madhuram Gate."
        keywords={['Contact Krishna Finance', 'Krishna Finance address Junagadh', 'Loan enquiry phone']}
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />

      <PageHeader
        eyebrow="Contact Krishna Finance"
        title="Let's Discuss Your Financial Requirements"
        subtitle="Visit our Junagadh office, call directly, email us, or start a loan enquiry over WhatsApp."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <ContactSection />

      <section className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <LoanApplicationForm id="apply-loan" />
        </div>
      </section>
    </>
  );
};

export default ContactPage;
