import React from 'react';
import { formatINR } from '@/utils/currencyFormatter';

interface LoanBreakdownChartProps {
  principal: number;
  totalInterest: number;
  principalPercentage: number;
  interestPercentage: number;
}

export const LoanBreakdownChart: React.FC<LoanBreakdownChartProps> = ({
  principal,
  totalInterest,
  principalPercentage,
  interestPercentage,
}) => {
  const size = 128;
  const strokeWidth = 16;
  const center = size / 2;
  const radius = center - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;

  const principalDash = (principalPercentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3.5 pt-3 border-t border-[#00875F]/15">
      <div className="relative h-24 w-24 shrink-0">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="w-full h-full -rotate-90"
          role="img"
          aria-label={`Loan repayment chart: ${principalPercentage}% Principal and ${interestPercentage}% Total Interest`}
        >
          {/* Interest background ring */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#002B36"
            strokeOpacity="0.22"
            strokeWidth={strokeWidth}
          />
          {/* Total Interest segment (accent teal) */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#00CFC1"
            strokeWidth={strokeWidth}
          />
          {/* Principal segment (primary emerald green) */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#00875F"
            strokeWidth={strokeWidth}
            strokeDasharray={`${principalDash} ${circumference}`}
            strokeLinecap="butt"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#475467]">
            Principal
          </span>
          <span className="text-sm font-extrabold text-[#002B36] tabular-nums">
            {principalPercentage}%
          </span>
        </div>
      </div>

      <div className="flex-1 w-full space-y-2 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-medium text-[#101828]">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#00875F] shrink-0"
              aria-hidden="true"
            />
            Principal ({principalPercentage}%)
          </span>
          <span className="font-bold text-[#002B36] tabular-nums">
            {formatINR(principal)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-medium text-[#101828]">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#00CFC1] shrink-0"
              aria-hidden="true"
            />
            Interest ({interestPercentage}%)
          </span>
          <span className="font-bold text-[#002B36] tabular-nums">
            {formatINR(totalInterest)}
          </span>
        </div>
      </div>
    </div>
  );
};
