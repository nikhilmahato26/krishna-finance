import React from 'react';
import {
  financialNetworkConfig,
  type NetworkPillarItem,
} from '@/config/bankPartners';

const NetworkIcon: React.FC<{ id: NetworkPillarItem['id'] }> = ({ id }) => {
  switch (id) {
    case 'public-sector':
      return (
        <svg viewBox="0 0 48 44" className="w-10 h-10" fill="none" aria-hidden="true">
          <path d="M24 5L5 15H43L24 5Z" fill="#002B36" />
          <rect x="8" y="16.5" width="32" height="2.5" rx="1" fill="#002B36" />
          <rect x="11" y="20.5" width="4" height="12" rx="1" fill="#002B36" />
          <rect x="18.5" y="20.5" width="4" height="12" rx="1" fill="#002B36" />
          <rect x="25.5" y="20.5" width="4" height="12" rx="1" fill="#002B36" />
          <rect x="33" y="20.5" width="4" height="12" rx="1" fill="#002B36" />
          <rect x="7" y="34" width="34" height="3" rx="1.2" fill="#002B36" />
          <rect x="5" y="38.5" width="38" height="3" rx="1.2" fill="#002B36" />
        </svg>
      );
    case 'private-sector':
      return (
        <svg viewBox="0 0 48 44" className="w-10 h-10" fill="none" aria-hidden="true">
          <path d="M24 5L5 15H43L24 5Z" fill="#00875F" />
          <rect x="8" y="16.5" width="32" height="2.5" rx="1" fill="#00875F" />
          <rect x="11" y="20.5" width="4" height="12" rx="1" fill="#00875F" />
          <rect x="18.5" y="20.5" width="4" height="12" rx="1" fill="#00875F" />
          <rect x="25.5" y="20.5" width="4" height="12" rx="1" fill="#00875F" />
          <rect x="33" y="20.5" width="4" height="12" rx="1" fill="#00875F" />
          <rect x="7" y="34" width="34" height="3" rx="1.2" fill="#00875F" />
          <rect x="5" y="38.5" width="38" height="3" rx="1.2" fill="#00875F" />
        </svg>
      );
    case 'nbfc-partners':
      return (
        <svg viewBox="0 0 48 44" className="w-10 h-10" fill="none" aria-hidden="true">
          {/* Left taller navy building */}
          <rect x="8" y="8" width="18" height="31" rx="2" fill="#002B36" />
          <rect x="11.5" y="12" width="3.5" height="3.5" rx="0.5" fill="#FFFFFF" />
          <rect x="18" y="12" width="3.5" height="3.5" rx="0.5" fill="#FFFFFF" />
          <rect x="11.5" y="18.5" width="3.5" height="3.5" rx="0.5" fill="#FFFFFF" />
          <rect x="18" y="18.5" width="3.5" height="3.5" rx="0.5" fill="#FFFFFF" />
          <rect x="11.5" y="25" width="3.5" height="3.5" rx="0.5" fill="#FFFFFF" />
          <rect x="18" y="25" width="3.5" height="3.5" rx="0.5" fill="#FFFFFF" />
          <rect x="14.5" y="32" width="5" height="7" rx="0.8" fill="#FFFFFF" />
          {/* Right emerald building */}
          <rect x="27" y="17" width="13" height="22" rx="2" fill="#00875F" />
          <rect x="30" y="20.5" width="3" height="3" rx="0.5" fill="#FFFFFF" />
          <rect x="35" y="20.5" width="3" height="3" rx="0.5" fill="#FFFFFF" />
          <rect x="30" y="26" width="3" height="3" rx="0.5" fill="#FFFFFF" />
          <rect x="35" y="26" width="3" height="3" rx="0.5" fill="#FFFFFF" />
          <rect x="32" y="32.5" width="4" height="6.5" rx="0.8" fill="#FFFFFF" />
          {/* Base line */}
          <rect x="5" y="38.5" width="38" height="2.5" rx="1.2" fill="#002B36" />
        </svg>
      );
    case 'loan-options':
      return (
        <svg viewBox="0 0 48 44" className="w-10 h-10" fill="none" aria-hidden="true">
          {/* Emerald coin with white Rupee symbol */}
          <circle cx="27" cy="14" r="10.5" fill="#00875F" />
          <path
            d="M23.5 9.5H30.5M23.5 12.8H29.8M23.5 9.5C26.2 9.5 27.6 10.9 27.6 12.8C27.6 14.7 26 16 23.5 16L28.5 20.5"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Navy hand supporting coin */}
          <path
            d="M8 28.5H15.5L21 31.2H32.5C34.2 31.2 35.5 32.3 35.5 33.8C35.5 35.2 34.4 36.2 32.7 36.5L19 39.2L10.5 36.2H8V28.5Z"
            fill="#002B36"
          />
        </svg>
      );
    case 'competitive-rates':
      return (
        <svg viewBox="0 0 48 44" className="w-10 h-10" fill="none" aria-hidden="true">
          <circle cx="22" cy="21" r="13.5" stroke="#002B36" strokeWidth="2.8" />
          <circle cx="17.5" cy="16.5" r="2.2" fill="#002B36" />
          <circle cx="26.5" cy="25.5" r="2.2" fill="#002B36" />
          <path
            d="M17.5 26L26.5 16"
            stroke="#002B36"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Downward emerald arrow */}
          <path
            d="M36 18V32.5M36 32.5L31 27.5M36 32.5L41 27.5"
            stroke="#00875F"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'easy-process':
      return (
        <svg viewBox="0 0 48 44" className="w-10 h-10" fill="none" aria-hidden="true">
          <rect
            x="9"
            y="6"
            width="24"
            height="29"
            rx="3"
            fill="#FFFFFF"
            stroke="#002B36"
            strokeWidth="2.4"
          />
          <path
            d="M14 14L16 16L19.5 12.5M22.5 14.5H28.5"
            stroke="#002B36"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 21L16 23L19.5 19.5M22.5 21.5H28.5"
            stroke="#002B36"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 28L16 30L19.5 26.5M22.5 28.5H25"
            stroke="#002B36"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="33" cy="30" r="8.5" fill="#00875F" stroke="#FFFFFF" strokeWidth="2" />
          <path
            d="M29.5 30L32 32.5L36.8 27.5"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
};

export const BankPartnersSection: React.FC = () => {
  return (
    <div className="flex flex-col h-full justify-between">
      {/* Heading with emerald highlight & curved gold underline */}
      <div className="text-center mb-5">
        <h2 className="font-heading text-2xl sm:text-[28px] font-extrabold text-[#002B36] leading-tight">
          Our{' '}
          <span className="relative inline-block pb-1.5 text-[#00875F]">
            Banking &amp; Financial
            <svg
              viewBox="0 0 220 12"
              className="pointer-events-none absolute left-0 bottom-0 w-full h-2.5"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M2 8.5C68 2 152 2 218 7.5"
                stroke="#F59E0B"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </span>{' '}
          Network
        </h2>
        <p className="text-xs sm:text-sm text-[#475467] mt-2 max-w-xl mx-auto leading-relaxed">
          {financialNetworkConfig.subtitle}
        </p>
      </div>

      {/* 6 Network Cards (3x2 grid) */}
      <div className="grid grid-cols-2 min-[380px]:grid-cols-3 gap-2.5 sm:gap-3.5">
        {financialNetworkConfig.pillars.map((pillar) => {
          const cardColors =
            pillar.tone === 'mint'
              ? 'bg-gradient-to-b from-[#F2FCF9] to-[#E6F7F1] border-[#C5ECE0]'
              : 'bg-gradient-to-b from-[#F5FAFF] to-[#EAF3FE] border-[#CBE0F7]';

          return (
            <div
              key={pillar.id}
              className={`rounded-2xl border ${cardColors} shadow-xs px-2.5 py-4 flex flex-col items-center justify-center text-center gap-2.5 min-h-[116px] sm:min-h-[124px]`}
            >
              <NetworkIcon id={pillar.id} />
              <p className="font-heading text-xs sm:text-[13.5px] font-bold text-[#002B36] leading-snug">
                {pillar.title}
              </p>
            </div>
          );
        })}
      </div>

      {/* Soft Mint Highlight Strip */}
      <div className="mt-4 rounded-xl bg-gradient-to-r from-[#E6F7F0] via-[#EFFAF5] to-[#E6F7F0] border border-[#00875F]/20 px-4 py-3 flex items-center gap-3.5">
        <span className="shrink-0 flex items-center justify-center" aria-hidden="true">
          <svg viewBox="0 0 36 40" className="w-8 h-9" fill="none">
            <path
              d="M18 2L4 8V18.5C4 27.6 10 35.8 18 38C26 35.8 32 27.6 32 18.5V8L18 2Z"
              fill="#00875F"
            />
            <path
              d="M12.5 20L16.5 24L24 15.5"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <div className="text-left">
          <p className="font-heading text-xs sm:text-sm font-extrabold text-[#002B36] leading-snug">
            {financialNetworkConfig.summaryHeadlinePrefix}
            <span className="text-[#00875F]">
              {financialNetworkConfig.summaryHeadlineHighlight}
            </span>
          </p>
          <p className="text-[11.5px] sm:text-xs text-[#475467] mt-0.5 leading-snug">
            {financialNetworkConfig.summarySubtext}
          </p>
        </div>
      </div>

      {/* Bottom Disclosure */}
      <p className="text-[11px] text-[#667085] text-center mt-3 leading-relaxed">
        {financialNetworkConfig.disclosure}
      </p>
    </div>
  );
};
