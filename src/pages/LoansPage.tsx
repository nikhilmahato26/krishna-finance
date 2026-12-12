import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { LoanServicesSection } from '@/components/sections/LoanServicesSection';
import { LoanProcessSection } from '@/components/sections/LoanProcessSection';
import { DSAPartnershipBanner } from '@/components/sections/DSAPartnershipBanner';

export const LoansPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Loan Services in Junagadh, Gujarat | Krishna Finance"
        description="Explore Personal Loan, Home Loan, Business Loan, LAP, Car Loan, Education Loan, Commercial Loan, Gold Loan, Machinery Loan, and Project Finance with Krishna Finance."
        keywords={['Loan services Junagadh', 'Personal loan', 'Home loan', 'Business loan', 'Machinery loan']}
        path="/loans"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Loan Services', path: '/loans' },
        ]}
      />
      <PageHeader
        eyebrow="All-In-One Financial Services"
        title="Loan Services Under One Roof"
        subtitle="Explore financing options tailored for personal goals, residential needs, and growing enterprises."
        breadcrumbs={[{ label: 'Loan Services' }]}
      />
      <LoanServicesSection />
      <LoanProcessSection />
      <DSAPartnershipBanner />
    </>
  );
};

export default LoansPage;
