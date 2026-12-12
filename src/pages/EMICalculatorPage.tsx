import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { EMICalculator } from '@/components/calculator/EMICalculator';
import { LoanApplicationForm } from '@/components/forms/LoanApplicationForm';
import { FAQSection } from '@/components/sections/FAQSection';

export const EMICalculatorPage: React.FC = () => {
  return (
    <>
      <SEO
        title="EMI Calculator | Krishna Finance Junagadh"
        description="Calculate your illustrative monthly EMI, total interest, and total payable amount with Krishna Finance's interactive loan EMI calculator."
        keywords={['EMI calculator', 'Loan EMI calculator India', 'Home loan EMI', 'Krishna Finance']}
        path="/emi-calculator"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'EMI Calculator', path: '/emi-calculator' },
        ]}
      />
      <PageHeader
        eyebrow="Financial Planning Tool"
        title="Interactive Loan EMI Calculator"
        subtitle="Adjust loan amount, illustrative interest rate (up to 36%), and repayment tenure in years to estimate your monthly EMI."
        breadcrumbs={[{ label: 'EMI Calculator' }]}
      />

      <section className="py-10 sm:py-14 bg-[#F5F8FA]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7">
            <EMICalculator id="page-emi-calculator" />
          </div>
          <div className="lg:col-span-5">
            <LoanApplicationForm id="apply-loan" />
          </div>
        </div>
      </section>

      <FAQSection />
    </>
  );
};

export default EMICalculatorPage;
