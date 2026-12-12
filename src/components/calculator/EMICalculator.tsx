import React, { useMemo, useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { emiConfig } from '@/config/emiConfig';
import { useLoanEnquiry } from '@/hooks/useLoanEnquiry';
import { formatINR } from '@/utils/currencyFormatter';
import { calculateEMI } from '@/utils/emiCalculator';
import { EMISlider } from '@/components/calculator/EMISlider';
import { EMIResults } from '@/components/calculator/EMIResults';

interface EMICalculatorProps {
  id?: string;
  preselectedLoanType?: string;
}

export const EMICalculator: React.FC<EMICalculatorProps> = ({
  id = 'emi-calculator',
  preselectedLoanType,
}) => {
  const [loanAmount, setLoanAmount] = useState<number>(emiConfig.amount.default);
  const [annualRate, setAnnualRate] = useState<number>(emiConfig.rate.default);
  const [tenureYears, setTenureYears] = useState<number>(emiConfig.tenure.default);
  const { navigateToLoanForm } = useLoanEnquiry();

  const emiResult = useMemo(
    () => calculateEMI(loanAmount, annualRate, tenureYears),
    [loanAmount, annualRate, tenureYears]
  );

  const handleReset = () => {
    setLoanAmount(emiConfig.amount.default);
    setAnnualRate(emiConfig.rate.default);
    setTenureYears(emiConfig.tenure.default);
  };

  const handleGetThisLoan = () => {
    navigateToLoanForm({
      loanType: preselectedLoanType,
      inrAmount: loanAmount,
    });
  };

  return (
    <div
      id={id}
      className="rounded-2xl bg-white border border-slate-200/90 shadow-panel overflow-hidden flex flex-col h-full"
    >
      {/* Header matching reference dark navy-teal header */}
      <div className="bg-gradient-to-r from-[#002B36] to-[#001E29] px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-xl bg-white/10 border border-[#00CFC1]/30 flex items-center justify-center text-[#00CFC1] shrink-0">
            <Calculator className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-heading text-xl sm:text-[22px] font-bold text-white leading-tight">
              EMI Calculator
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
              Plan your monthly payment instantly.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset calculator values to defaults"
          className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-teal-100 px-3 py-1.5 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Left Controls */}
          <div className="md:col-span-6 xl:col-span-7 min-w-0 flex flex-col justify-center space-y-5">
            <EMISlider
              id={`${id}-amount`}
              label="Loan Amount"
              value={loanAmount}
              min={emiConfig.amount.min}
              max={emiConfig.amount.max}
              step={emiConfig.amount.step}
              minLabel={emiConfig.amount.minLabel}
              maxLabel={emiConfig.amount.maxLabel}
              prefix="₹"
              formatDisplay={(val) => formatINR(val, false)}
              onChange={setLoanAmount}
            />

            <EMISlider
              id={`${id}-rate`}
              label="Interest Rate (p.a.)"
              value={annualRate}
              min={emiConfig.rate.min}
              max={emiConfig.rate.max}
              step={emiConfig.rate.step}
              minLabel={emiConfig.rate.minLabel}
              maxLabel={emiConfig.rate.maxLabel}
              suffix="%"
              formatDisplay={(val) => val.toFixed(2)}
              onChange={setAnnualRate}
            />

            <EMISlider
              id={`${id}-tenure`}
              label="Tenure"
              value={tenureYears}
              min={emiConfig.tenure.min}
              max={emiConfig.tenure.max}
              step={emiConfig.tenure.step}
              minLabel={emiConfig.tenure.minLabel}
              maxLabel={emiConfig.tenure.maxLabel}
              suffix={tenureYears === 1 ? 'Year' : 'Years'}
              formatDisplay={(val) => String(Math.round(val))}
              onChange={setTenureYears}
            />
          </div>

          {/* Right Results & Donut Chart */}
          <div className="md:col-span-6 xl:col-span-5 min-w-0">
            <EMIResults
              result={emiResult}
              onGetThisLoan={handleGetThisLoan}
            />
          </div>
        </div>

        {/* Illustrative Estimate Disclaimer */}
        <p className="text-[11.5px] leading-relaxed text-[#667085] pt-3 border-t border-slate-100">
          {emiConfig.disclaimer}
        </p>
      </div>
    </div>
  );
};
