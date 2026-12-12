import React from 'react';
import { Link } from 'react-router-dom';
import { quickNavLoans } from '@/config/loanProducts';
import { LoanIcon } from '@/components/common/LoanIcon';

export const LoanCategoryNavigation: React.FC = () => {
  return (
    <section
      aria-label="Quick Loan Categories"
      className="relative z-10 -mt-6 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="rounded-2xl bg-white border border-slate-200/90 shadow-elevated p-3 sm:p-4">
          <div className="grid grid-cols-2 sm:grid-cols-5 xl:grid-cols-10 gap-2.5">
            {quickNavLoans.map((loan) => (
              <Link
                key={loan.id}
                to={`/loans/${loan.slug}`}
                className="group flex flex-col items-center justify-center text-center rounded-xl border border-slate-100 bg-[#F5F8FA]/65 hover:bg-[#E8F8F3] hover:border-[#00875F]/40 px-2 py-3 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00875F]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#00875F]/20 text-[#00875F] group-hover:bg-[#00875F] group-hover:text-white transition-colors shadow-xs">
                  <LoanIcon name={loan.iconName} className="w-5 h-5" />
                </span>
                <span className="mt-2 text-xs font-bold text-[#002B36] group-hover:text-[#006E4D] leading-tight line-clamp-2">
                  {loan.shortName}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
