import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbEntry {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbEntry[];
  variant?: 'light' | 'dark';
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  variant = 'light',
}) => {
  const isDark = variant === 'dark';

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        <li>
          <Link
            to="/"
            className={`inline-flex items-center gap-1 font-medium transition-colors ${
              isDark
                ? 'text-teal-200 hover:text-white'
                : 'text-[#667085] hover:text-[#00875F]'
            }`}
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              <ChevronRight
                className={`w-3.5 h-3.5 ${
                  isDark ? 'text-teal-300/60' : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={`font-medium transition-colors ${
                    isDark
                      ? 'text-teal-200 hover:text-white'
                      : 'text-[#667085] hover:text-[#00875F]'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={`font-semibold ${
                    isDark ? 'text-white' : 'text-[#101828]'
                  }`}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
