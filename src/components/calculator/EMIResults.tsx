import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { EMICalculationResult } from '@/types';
import { formatINR } from '@/utils/currencyFormatter';
import { buildEMIEnquiryMessage, buildWhatsAppUrl } from '@/utils/whatsapp';
import { LoanBreakdownChart } from '@/components/calculator/LoanBreakdownChart';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

interface EMIResultsProps {
  result: EMICalculationResult;
  onGetThisLoan: () => void;
}

export const EMIResults: React.FC<EMIResultsProps> = ({
  result,
  onGetThisLoan,
}) => {
  const whatsappUrl = buildWhatsAppUrl(
    buildEMIEnquiryMessage({
      loanAmount: result.principal,
      annualRate: result.annualRatePercent,
      tenureYears: result.tenureYears,
      monthlyEmi: result.monthlyEmi,
    })
  );

  return (
    <div className="rounded-xl bg-[#E8F8F3] border border-[#00875F]/20 p-5 flex flex-col justify-between h-full space-y-4">
      <div className="space-y-4">
        <div className="text-center pb-3 border-b border-[#00875F]/15">
          <p className="text-xs font-bold uppercase tracking-wider text-[#002B36]">
            Your Monthly EMI
          </p>
          <p
            aria-live="polite"
            className="mt-1 font-heading text-3xl sm:text-[34px] font-extrabold text-[#00875F] tabular-nums"
          >
            {formatINR(result.monthlyEmi)}
          </p>
          <p className="text-[11px] font-medium text-[#475467] mt-0.5 tabular-nums">
            For {result.tenureMonths} monthly installments
          </p>
        </div>

        <dl className="space-y-2 text-sm">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#475467] font-medium">Principal Amount</dt>
            <dd className="font-bold text-[#002B36] tabular-nums">
              {formatINR(result.principal)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#475467] font-medium">Total Interest</dt>
            <dd className="font-bold text-[#002B36] tabular-nums">
              {formatINR(result.totalInterest)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#00875F]/15">
            <dt className="text-[#002B36] font-bold">Total Payable</dt>
            <dd className="font-extrabold text-[#002B36] tabular-nums">
              {formatINR(result.totalPayable)}
            </dd>
          </div>
        </dl>

        <LoanBreakdownChart
          principal={result.principal}
          totalInterest={result.totalInterest}
          principalPercentage={result.principalPercentage}
          interestPercentage={result.interestPercentage}
        />
      </div>

      <div className="space-y-2 pt-1">
        <button
          type="button"
          onClick={onGetThisLoan}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] active:scale-[0.99] text-white font-semibold text-sm px-5 py-3 shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CFC1] focus-visible:ring-offset-2"
        >
          <span>Get This Loan</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-[#00875F]/35 bg-white hover:bg-[#F5F8FA] text-[#002B36] font-semibold text-xs px-4 py-2.5 transition-colors"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 text-[#00875F]" />
          <span>Enquire with these values on WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
