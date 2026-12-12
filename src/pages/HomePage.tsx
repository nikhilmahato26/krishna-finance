import React from 'react';
import { SEO } from '@/components/common/SEO';
import { HeroSection } from '@/components/sections/HeroSection';
import { LoanCategoryNavigation } from '@/components/sections/LoanCategoryNavigation';
import { LoanApplicationForm } from '@/components/forms/LoanApplicationForm';
import { EMICalculator } from '@/components/calculator/EMICalculator';
import { StatisticsSection } from '@/components/sections/StatisticsSection';
import { DSAPartnershipBanner } from '@/components/sections/DSAPartnershipBanner';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { BankPartnersSection } from '@/components/sections/BankPartnersSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { LoanServicesSection } from '@/components/sections/LoanServicesSection';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { LoanProcessSection } from '@/components/sections/LoanProcessSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { ContactSection } from '@/components/sections/ContactSection';

export const HomePage: React.FC = () => {
  return (
    <>
      <SEO
        title="Krishna Finance | Loan & Financial Services in Junagadh, Gujarat"
        description="Explore personal loans, home loans, business loans, car loans, loan against property and other financial services with Krishna Finance in Junagadh, Gujarat. Calculate your EMI and enquire today."
        keywords={[
          'Krishna Finance Junagadh',
          'Loan services in Junagadh',
          'Personal loan Junagadh',
          'Home loan Junagadh',
          'Business loan Junagadh',
          'Loan against property Junagadh',
          'Car loan Junagadh',
          'Financial services Gujarat',
          'EMI calculator',
          'Machinery loan Junagadh',
          'DSA partnership Gujarat',
        ]}
        path="/"
        structuredDataType="home"
      />

      {/* 2. Premium Hero Section */}
      <HeroSection />

      {/* 3. Quick Loan Category Navigation */}
      <LoanCategoryNavigation />

      {/* 4. Loan Application Form + Interactive EMI Calculator */}
      <section
        aria-label="Loan Enquiry and EMI Calculator"
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#F5F8FA]/60"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5">
              <LoanApplicationForm />
            </div>
            <div className="lg:col-span-7">
              <EMICalculator />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Business Statistics (or Verified Service Highlights) */}
      <StatisticsSection />

      {/* 6. Direct DSA Partnership Banner */}
      <DSAPartnershipBanner />

      {/* 7. Customer Reviews + Banking & NBFC Partners */}
      <section
        aria-label="Customer Reviews and Lending Institutions"
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#F5F8FA]/70"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5">
            <TestimonialsSection />
          </div>
          <div className="lg:col-span-7">
            <BankPartnersSection />
          </div>
        </div>
      </section>

      {/* 8. About Krishna Finance */}
      <AboutSection />

      {/* 9. Detailed Loan Services */}
      <LoanServicesSection />

      {/* 10. Why Choose Krishna Finance */}
      <WhyChooseUs />

      {/* 11. Loan Enquiry Process */}
      <LoanProcessSection />

      {/* 12. Frequently Asked Questions */}
      <FAQSection />

      {/* 13. Contact Section */}
      <ContactSection />
    </>
  );
};

export default HomePage;
