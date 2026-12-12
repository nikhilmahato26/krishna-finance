import React from 'react';
import { Breadcrumbs, type BreadcrumbEntry } from '@/components/common/Breadcrumbs';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbEntry[];
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
}) => {
  return (
    <section className="bg-gradient-to-br from-[#001E29] via-[#002B36] to-[#00232E] text-white py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} variant="dark" />
        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#00CFC1] mb-2">
            {eyebrow}
          </p>
        )}
        <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};
