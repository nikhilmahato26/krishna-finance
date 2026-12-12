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

      {/* 2. Premium Hero Section (Desktop 3-col + Mobile 2-col + integrated 4-stat bar) */}
      <HeroSection />

      {/* 3. Desktop Quick Loan Category Navigation Strip */}
      <LoanCategoryNavigation variant="desktop-strip" />

      {/* 4. Loan Application Form + Mobile Loan Services Grid + EMI Calculator */}
      <section
        aria-label="Loan Enquiry and EMI Calculator"
        className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#F5F8FA]/60"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5">
              <LoanApplicationForm />
            </div>

            {/* Mobile compact 11-tile Our Loan Services grid right between Apply & EMI Calculator */}
            <div className="lg:hidden -mx-4">
              <LoanCategoryNavigation variant="mobile-grid" />
            </div>

            <div className="lg:col-span-7">
              <EMICalculator />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Desktop 4-Column Business Statistics Strip */}
      <StatisticsSection />

      {/* 6. Direct DSA Partnership Banner + Ideal For Professions */}
      <DSAPartnershipBanner />

      {/* 7. Desktop Side-by-Side Customer Reviews + Banking Partners */}
      <section
        aria-label="Customer Reviews and Banking Partners"
        className="hidden lg:block py-12 px-4 sm:px-6 lg:px-8 bg-[#F5F8FA]/70"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8 items-stretch">
          <div className="col-span-5">
            <TestimonialsSection heading="Customer Reviews" />
          </div>
          <div className="col-span-7">
            <BankPartnersSection />
          </div>
        </div>
      </section>

      {/* 7b. Mobile Order: Banking Partners -> Why Choose Us -> What Our Customers Say */}
      <section
        aria-label="Banking and NBFC Partners"
        className="lg:hidden py-8 px-4 bg-[#F5F8FA]/70"
      >
        <BankPartnersSection />
      </section>

      {/* 8. Why Choose Krishna Finance */}
      <WhyChooseUs />

      <section
        aria-label="Customer Testimonials"
        className="lg:hidden py-8 px-4 bg-[#F5F8FA]/70 border-t border-slate-200/70"
      >
        <TestimonialsSection heading="What Our Customers Say" />
      </section>

      {/* 9. Detailed Loan Services */}
      <LoanServicesSection />

      {/* 10. About Krishna Finance */}
      <AboutSection />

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
