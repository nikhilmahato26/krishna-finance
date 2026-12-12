import React from 'react';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { businessConfig } from '@/config/business';

export const FinancialDisclaimer: React.FC = () => {
  return (
    <section
      aria-label="Financial Disclaimer"
      className="bg-[#F5F8FA] border-t border-slate-200 py-5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-start gap-3 text-xs sm:text-[13px] leading-relaxed text-[#475467]">
          <Info
            className="w-4 h-4 text-[#00875F] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold text-[#002B36]">Disclaimer: </strong>
            {businessConfig.financialDisclaimer}{' '}
            <Link
              to="/disclaimer"
              className="font-semibold text-[#00875F] hover:underline whitespace-nowrap"
            >
              Read full disclaimer
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};
