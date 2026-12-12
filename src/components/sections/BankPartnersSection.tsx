import React from 'react';
import { getVerifiedBankPartners, partnerSummaryClaim } from '@/config/bankPartners';

const renderBankMark = (id: string) => {
  switch (id) {
    case 'sbi':
      return (
        <div className="flex items-center gap-2">
          <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="15" fill="#1C75BC" />
            <circle cx="16" cy="13.5" r="4.2" fill="#FFFFFF" />
            <rect x="14.6" y="16" width="2.8" height="14" fill="#FFFFFF" />
          </svg>
          <span className="font-heading text-xl font-extrabold tracking-tight text-[#1B3B82]">
            SBI
          </span>
        </div>
      );
    case 'hdfc':
      return (
        <div className="flex items-center gap-1.5">
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <rect width="24" height="24" fill="#ED232A" />
            <rect x="10.5" y="0" width="3" height="24" fill="#FFFFFF" />
            <rect x="0" y="10.5" width="24" height="3" fill="#FFFFFF" />
            <rect x="7" y="7" width="10" height="10" fill="#FFFFFF" />
            <rect x="8.5" y="8.5" width="7" height="7" fill="#004C8F" />
          </svg>
          <span className="bg-[#004C8F] text-white font-heading font-extrabold text-[11px] sm:text-xs px-2 py-1 tracking-wide">
            HDFC BANK
          </span>
        </div>
      );
    case 'icici':
      return (
        <div className="flex items-center gap-1.5">
          <svg width="24" height="24" viewBox="0 0 28 28" aria-hidden="true">
            <defs>
              <linearGradient id="iciciGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F58220" />
                <stop offset="100%" stopColor="#9E2A2B" />
              </linearGradient>
            </defs>
            <circle cx="14" cy="14" r="13" fill="url(#iciciGrad)" />
            <circle cx="15" cy="8.5" r="2.1" fill="#FFFFFF" />
            <path
              d="M12.5 12.5H16L13.5 21H10.5L12.5 12.5Z"
              fill="#FFFFFF"
            />
          </svg>
          <span className="font-heading italic text-base sm:text-lg font-extrabold text-[#9E2A2B] tracking-tight">
            ICICI Bank
          </span>
        </div>
      );
    case 'axis':
      return (
        <div className="flex items-center gap-2">
          <svg width="24" height="22" viewBox="0 0 28 24" aria-hidden="true">
            <path d="M14 2L2 22H9L14 13L19 22H26L14 2Z" fill="#97144D" />
          </svg>
          <span className="font-heading text-sm sm:text-base font-extrabold text-[#97144D] tracking-tight">
            AXIS BANK
          </span>
        </div>
      );
    case 'kotak':
      return (
        <div className="flex items-center gap-2">
          <svg width="28" height="18" viewBox="0 0 36 22" aria-hidden="true">
            <circle cx="11" cy="11" r="8.5" fill="#ED1C24" />
            <circle cx="25" cy="11" r="8.5" fill="#003874" />
            <circle cx="11" cy="11" r="4" fill="#FFFFFF" />
            <circle cx="25" cy="11" r="4" fill="#FFFFFF" />
          </svg>
          <div className="leading-none text-left">
            <span className="block font-heading text-base font-extrabold text-[#003874]">
              kotak
            </span>
            <span className="block text-[9px] font-semibold text-[#475467]">
              Kotak Mahindra Bank
            </span>
          </div>
        </div>
      );
    default:
      return null;
  }
};

export const BankPartnersSection: React.FC = () => {
  const verifiedPartners = getVerifiedBankPartners();

  return (
    <div className="flex flex-col h-full">
      <div className="text-center mb-5">
        <div className="flex items-center justify-center gap-3">
          <span className="hidden sm:block h-[2px] w-8 bg-gradient-to-r from-transparent to-[#00875F]" />
          <h2 className="font-heading text-2xl sm:text-[26px] font-extrabold text-[#002B36]">
            Our Banking &amp; NBFC Partners
          </h2>
          <span className="hidden sm:block h-[2px] w-8 bg-gradient-to-l from-transparent to-[#00875F]" />
        </div>
        <p className="text-xs sm:text-sm text-[#667085] mt-1.5 max-w-xl mx-auto">
          We work with leading banks and financial institutions to provide you
          the best loan options with competitive rates.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 flex-1">
        {verifiedPartners.map((partner) => (
          <div
            key={partner.id}
            aria-label={partner.name}
            className="flex items-center justify-center rounded-xl bg-white border border-slate-200 px-3 py-4 shadow-xs min-h-[74px] hover:border-[#00875F]/40 transition-colors"
          >
            {renderBankMark(partner.id)}
          </div>
        ))}

        {partnerSummaryClaim.verified && (
          <div className="flex items-center justify-center rounded-xl bg-white border border-slate-200 px-3 py-4 shadow-xs min-h-[74px]">
            <span className="font-heading text-sm sm:text-base font-extrabold text-[#002B36]">
              {partnerSummaryClaim.label}
            </span>
          </div>
        )}
      </div>

      <p className="text-[11px] text-[#667085] text-center mt-3">
        Krishna Finance operates as an independent financial services
        facilitator and is not owned or endorsed by any listed institution.
      </p>
    </div>
  );
};
