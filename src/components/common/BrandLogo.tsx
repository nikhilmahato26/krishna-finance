import React from 'react';
import krishnaLogoImg from '@/assets/logos/krishna-finance-logo.webp';
import { businessConfig } from '@/config/business';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  compact = false,
}) => {
  const isDarkBg = variant === 'dark';

  const imgClass = compact
    ? 'h-9 sm:h-10 w-auto object-contain block'
    : isDarkBg
      ? 'h-10 sm:h-12 w-auto object-contain block'
      : 'h-11 sm:h-12 xl:h-14 w-auto object-contain block';

  if (isDarkBg) {
    return (
      <span className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm select-none">
        <img
          src={krishnaLogoImg}
          alt={`${businessConfig.name} — ${businessConfig.brandTagline}`}
          width={925}
          height={186}
          className={imgClass}
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center select-none">
      <img
        src={krishnaLogoImg}
        alt={`${businessConfig.name} — ${businessConfig.brandTagline}`}
        width={925}
        height={186}
        className={imgClass}
      />
    </span>
  );
};
