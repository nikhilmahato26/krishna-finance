import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  decorated?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  decorated = false,
}) => {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={`${
        isCenter ? 'text-center mx-auto max-w-2xl' : 'text-left'
      } mb-8 md:mb-10`}
    >
      {eyebrow && (
        <p
          className={`text-xs font-bold uppercase tracking-[0.16em] mb-2 ${
            isDark ? 'text-[#00CFC1]' : 'text-[#00875F]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <div
        className={`flex items-center gap-4 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        {decorated && isCenter && (
          <span
            className="hidden sm:block h-[2px] w-10 bg-gradient-to-r from-transparent to-[#00875F]"
            aria-hidden="true"
          />
        )}
        <h2
          className={`font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-tight ${
            isDark ? 'text-white' : 'text-[#002B36]'
          }`}
        >
          {title}
        </h2>
        {decorated && isCenter && (
          <span
            className="hidden sm:block h-[2px] w-10 bg-gradient-to-l from-transparent to-[#00875F]"
            aria-hidden="true"
          />
        )}
      </div>
      {subtitle && (
        <p
          className={`mt-3 text-base sm:text-[17px] leading-relaxed ${
            isDark ? 'text-slate-200' : 'text-[#667085]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
