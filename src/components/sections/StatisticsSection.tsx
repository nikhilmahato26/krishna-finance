import React, { useEffect, useRef, useState } from 'react';
import { Award, Handshake, UserCheck, UsersRound } from 'lucide-react';
import {
  serviceHighlightsFallback,
  statisticsConfig,
} from '@/config/statistics';

const iconLookup = {
  UsersRound,
  Handshake,
  Award,
  UserCheck,
};

interface AnimatedStatProps {
  target: number;
  suffix: string;
}

const AnimatedStatNumber: React.FC<AnimatedStatProps> = ({
  target,
  suffix,
}) => {
  const [count, setCount] = useState(target);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || hasAnimated) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          const duration = 900;
          const start = performance.now();

          const step = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
};

export const StatisticsSection: React.FC = () => {
  const verifiedStats = statisticsConfig.filter((s) => s.verified);

  return (
    <section
      aria-label={
        verifiedStats.length > 0 ? 'Business Statistics' : 'Service Highlights'
      }
      className="hidden lg:block py-6 sm:py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="rounded-2xl bg-white border border-slate-200/90 shadow-card px-6 py-6 sm:py-7">
          {verifiedStats.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 gap-6 lg:gap-0">
              {verifiedStats.map((stat) => {
                const Icon = iconLookup[stat.iconName];
                return (
                  <div
                    key={stat.id}
                    className="flex items-center justify-center gap-3.5 pt-5 first:pt-0 lg:pt-0 lg:px-5"
                  >
                    <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#E8F8F3] text-[#00875F]">
                      <Icon className="w-6 h-6" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-heading text-2xl xl:text-[26px] font-extrabold text-[#002B36] leading-none">
                        <AnimatedStatNumber
                          target={stat.numericValue}
                          suffix={stat.suffix}
                        />
                      </p>
                      <p className="mt-1.5 text-xs xl:text-sm font-semibold text-[#475467]">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 gap-6 md:gap-0">
              {serviceHighlightsFallback.map((item) => {
                const Icon = iconLookup[item.iconName];
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-center gap-4 pt-5 first:pt-0 md:pt-0 md:px-6"
                  >
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E8F8F3] text-[#00875F]">
                      <Icon className="w-7 h-7" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-heading text-lg sm:text-xl font-extrabold text-[#002B36] leading-tight">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#667085]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
