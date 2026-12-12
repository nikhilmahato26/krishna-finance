import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { AboutSection } from '@/components/sections/AboutSection';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { LoanProcessSection } from '@/components/sections/LoanProcessSection';
import { ContactSection } from '@/components/sections/ContactSection';

export const AboutPage: React.FC = () => {
  return (
    <>
      <SEO
        title="About Us | Krishna Finance - Junagadh, Gujarat"
        description="Learn about Krishna Finance in Junagadh, Gujarat — facilitating personal, home, business, vehicle, and property loan enquiries under one roof."
        keywords={['About Krishna Finance', 'Financial consultancy Junagadh', 'Loan services Gujarat']}
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />
      <PageHeader
        eyebrow="About Us"
        title="About Krishna Finance"
        subtitle="Loan and financial services facilitation under one roof in Junagadh, Gujarat."
        breadcrumbs={[{ label: 'About Us' }]}
      />
      <AboutSection showFullPageLink={false} />
      <WhyChooseUs />
      <LoanProcessSection />
      <ContactSection />
    </>
  );
};

export default AboutPage;
