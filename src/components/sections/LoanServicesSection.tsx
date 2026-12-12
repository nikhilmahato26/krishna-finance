import React from 'react';
import { Calculator } from 'lucide-react';
import { loanProducts } from '@/config/loanProducts';
import { useLoanEnquiry } from '@/hooks/useLoanEnquiry';
import { SectionHeading } from '@/components/common/SectionHeading';
import { LoanCard } from '@/components/loans/LoanCard';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { buildDefaultWhatsAppMessage, buildWhatsAppUrl } from '@/utils/whatsapp';

export const LoanServicesSection: React.FC = () => {
  const { navigateToEMICalculator } = useLoanEnquiry();

  return (
    <section
      id="loan-services"
      className="py-14 sm:py-16 bg-[#F5F8FA] border-t border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Loan Portfolio"
          title="Financial Solutions for Every Goal"
          subtitle="Explore loan options for your personal, professional and business requirements."
          decorated
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {loanProducts.map((loan) => (
            <LoanCard key={loan.id} loan={loan} />
          ))}

          {/* 12th Card: Keeps 2, 3, and 4-column grids symmetrical while offering instant guidance */}
          <article className="rounded-2xl bg-gradient-to-br from-[#002B36] to-[#001E29] text-white shadow-card p-6 flex flex-col justify-between">
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 border border-[#00CFC1]/35 text-[#00CFC1] mb-4">
                <Calculator className="w-6 h-6" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-lg font-bold text-white">
                Need Help Choosing?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                Compare monthly EMIs or connect directly with Krishna Finance to
                discuss your requirement.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/15 flex items-center gap-2.5">
              <button
                type="button"
                onClick={navigateToEMICalculator}
                className="flex-1 inline-flex items-center justify-center rounded-full border border-[#00CFC1]/45 hover:bg-white/10 text-white font-semibold text-xs sm:text-[13px] px-3.5 py-2.5 transition-colors cursor-pointer"
              >
                EMI Tool
              </button>
              <a
                href={buildWhatsAppUrl(buildDefaultWhatsAppMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-xs sm:text-[13px] px-3.5 py-2.5 transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

