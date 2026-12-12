import React from 'react';
import { Calculator, FileText, PhoneCall } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { useLoanEnquiry } from '@/hooks/useLoanEnquiry';

export const MobileActionBar: React.FC = () => {
  const { navigateToLoanForm, navigateToEMICalculator } = useLoanEnquiry();

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,30,41,0.08)] pb-[env(safe-area-inset-bottom)]"
      role="region"
      aria-label="Quick Mobile Actions"
    >
      <div className="grid grid-cols-3 divide-x divide-slate-200 h-14">
        <a
          href={businessConfig.phoneHref}
          className="flex flex-col items-center justify-center gap-0.5 text-[#002B36] hover:bg-[#F5F8FA] active:bg-[#E8F8F3] transition-colors"
        >
          <PhoneCall className="w-4 h-4 text-[#00875F]" aria-hidden="true" />
          <span className="text-[11px] font-semibold">Call Now</span>
        </a>

        <button
          type="button"
          onClick={navigateToEMICalculator}
          className="flex flex-col items-center justify-center gap-0.5 text-[#002B36] hover:bg-[#F5F8FA] active:bg-[#E8F8F3] transition-colors cursor-pointer"
        >
          <Calculator className="w-4 h-4 text-[#00875F]" aria-hidden="true" />
          <span className="text-[11px] font-semibold">Calculate EMI</span>
        </button>

        <button
          type="button"
          onClick={() => navigateToLoanForm()}
          className="flex flex-col items-center justify-center gap-0.5 bg-[#00875F] hover:bg-[#006E4D] text-white transition-colors cursor-pointer"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          <span className="text-[11px] font-semibold">Apply for Loan</span>
        </button>
      </div>
    </div>
  );
};
