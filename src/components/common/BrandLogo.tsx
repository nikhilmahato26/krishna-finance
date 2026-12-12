import React from 'react';
import { businessConfig } from '@/config/business';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Vector recreation of the Krishna Finance monogram & wordmark from the reference.
 * Combines the stylized geometric "K" with integrated Rupee (₹) strokes.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  compact = false,
}) => {
  const isDarkBg = variant === 'dark';
  const primaryText = isDarkBg ? 'text-white' : 'text-[#002B36]';
  const taglineText = isDarkBg ? 'text-[#A7D8D4]' : 'text-[#006E4D]';
  const pillarFill = isDarkBg ? '#FFFFFF' : '#002B36';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={compact ? 38 : 44}
        height={compact ? 38 : 44}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Left outer structural frame inspired by the reference icon */}
        <path
          d="M8 14C8 10.6863 10.6863 8 14 8H28V14H14V50H28V56H14C10.6863 56 8 53.3137 8 50V14Z"
          fill={pillarFill}
        />
        {/* Rupee-inspired top horizontal bars & arc inside left spine */}
        <path
          d="M17.5 21H27.5M17.5 26H26M17.5 21C21.8 21 24 23 24 26C24 29 21.5 31 17.5 31L25.5 39"
          stroke="#00875F"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Dynamic bright teal "K" diagonal strokes */}
        <path
          d="M29.5 31.5L47.5 11H57L37.5 32.5L57.5 53H47.5L29.5 33V31.5Z"
          fill="#00CFC1"
        />
        {/* Accent emerald inner highlight */}
        <path
          d="M37.5 32.5L52 16.5H57L37.5 32.5Z"
          fill="#00875F"
          fillOpacity="0.45"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-heading font-extrabold tracking-tight ${
            compact ? 'text-[16px]' : 'text-[18px] sm:text-[19px]'
          } ${primaryText}`}
        >
          KRISHNA
        </span>
        <span
          className={`font-heading font-extrabold tracking-tight ${
            compact ? 'text-[15px]' : 'text-[17px] sm:text-[18px]'
          } ${primaryText} -mt-0.5`}
        >
          FINANCE
        </span>
        <span
          className={`mt-1 text-[8.5px] sm:text-[9px] font-semibold tracking-[0.14em] uppercase ${taglineText}`}
        >
          {businessConfig.brandTagline}
        </span>
      </span>
    </span>
  );
};
