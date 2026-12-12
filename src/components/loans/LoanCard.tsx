import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { LoanProduct } from '@/types';
import { useLoanEnquiry } from '@/hooks/useLoanEnquiry';
import { LoanIcon } from '@/components/common/LoanIcon';

interface LoanCardProps {
  loan: LoanProduct;
}

export const LoanCard: React.FC<LoanCardProps> = ({ loan }) => {
  const { navigateToLoanForm } = useLoanEnquiry();

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="group rounded-2xl bg-white border border-slate-200 hover:border-[#00875F]/45 shadow-card hover:shadow-elevated p-6 flex flex-col justify-between transition-colors"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F] group-hover:bg-[#00875F] group-hover:text-white transition-colors">
            <LoanIcon name={loan.iconName} className="w-6 h-6" />
          </span>
          <Link
            to={`/loans/${loan.slug}`}
            aria-label={`View ${loan.name} details`}
            className="text-slate-400 group-hover:text-[#00875F] transition-colors"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <h3 className="font-heading text-lg font-bold text-[#002B36] group-hover:text-[#00875F] transition-colors">
          <Link to={`/loans/${loan.slug}`}>{loan.name}</Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#667085]">
          {loan.shortDescription}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2.5">
        <Link
          to={`/loans/${loan.slug}`}
          className="flex-1 inline-flex items-center justify-center rounded-full border border-[#002B36]/20 hover:border-[#00875F] text-[#002B36] hover:text-[#00875F] font-semibold text-xs sm:text-[13px] px-3.5 py-2.5 transition-colors text-center"
        >
          Learn More
        </Link>
        <button
          type="button"
          onClick={() => navigateToLoanForm({ loanType: loan.name })}
          className="flex-1 inline-flex items-center justify-center rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-xs sm:text-[13px] px-3.5 py-2.5 shadow-xs transition-colors cursor-pointer"
        >
          Apply Now
        </button>
      </div>
    </motion.article>
  );
};
