import React from 'react';
import { Building2, Landmark, Shield } from 'lucide-react';
import {
  getVerifiedBankPartners,
  partnerSummaryClaim,
} from '@/config/bankPartners';

const institutionTypes = [
  {
    title: 'Public Sector Banks',
    subtitle: 'Nationalized housing, MSME & retail programs',
  },
  {
    title: 'Private Sector Banks',
    subtitle: 'Consumer, vehicle, corporate & property finance',
  },
  {
    title: 'NBFC Institutions',
    subtitle: 'Business, machinery & secured lending options',
  },
  {
    title: 'Housing Finance',
    subtitle: 'Home purchase, construction & LAP options',
  },
  {
    title: 'Commercial Lenders',
    subtitle: 'Equipment, commercial space & project finance',
  },
  {
    title: 'Option Comparison',
    subtitle: 'Guided review of applicable lender criteria',
  },
];

export const BankPartnersSection: React.FC = () => {
  const verifiedPartners = getVerifiedBankPartners();

  return (
    <div className="flex flex-col h-full">
      <div className="text-center mb-5">
        <h2 className="font-heading text-2xl sm:text-[26px] font-extrabold text-[#002B36]">
          Our Banking &amp; NBFC Partners
        </h2>
        <p className="text-sm text-[#667085] mt-1">
          {verifiedPartners.length > 0
            ? 'Explore financing options across participating lending institutions.'
            : 'Independent loan facilitation across multiple categories of lending institutions.'}
        </p>
      </div>

      {verifiedPartners.length > 0 ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {verifiedPartners.map((partner) => (
              <div
                key={partner.id}
                className="flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 px-4 py-4 shadow-xs min-h-[72px]"
              >
                <Landmark
                  className="w-5 h-5 shrink-0"
                  style={{ color: partner.accentColor }}
                  aria-hidden="true"
                />
                <span
                  className="font-heading text-sm sm:text-base font-extrabold tracking-tight text-center"
                  style={{ color: partner.accentColor }}
                >
                  {partner.shortLabel}
                </span>
              </div>
            ))}
            {partnerSummaryClaim.verified && (
              <div className="flex items-center justify-center rounded-xl bg-[#F5F8FA] border border-slate-200 px-4 py-4 min-h-[72px]">
                <span className="font-heading text-sm sm:text-base font-extrabold text-[#002B36]">
                  {partnerSummaryClaim.label}
                </span>
              </div>
            )}
          </div>
          <p className="text-[11px] text-[#667085] text-center">
            Krishna Finance operates as an independent financial services facilitator and is not owned or endorsed by any listed bank.
          </p>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {institutionTypes.map((inst) => (
              <div
                key={inst.title}
                className="rounded-xl bg-white border border-slate-200 px-4 py-3 shadow-xs flex items-start gap-3"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8F8F3] text-[#00875F]">
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-xs sm:text-sm font-bold text-[#002B36]">
                    {inst.title}
                  </h3>
                  <p className="text-[11.5px] text-[#667085] mt-0.5 leading-snug">
                    {inst.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="inline-flex items-center justify-center gap-1.5 text-[11px] text-[#667085] text-center pt-1">
            <Shield className="w-3.5 h-3.5 text-[#00875F] shrink-0" aria-hidden="true" />
            <span>
              Specific bank/NBFC names are displayed upon formal partner authorization. Krishna Finance is an independent facilitator.
            </span>
          </p>
        </div>
      )}
    </div>
  );
};
