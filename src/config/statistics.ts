import type { StatisticItem } from '@/types';

/**
 * Business statistics supplied in the reference visual.
 * Keep `verified: false` until Krishna Finance formally verifies each figure.
 * Unverified metrics are withheld from public display by default.
 */
export const statisticsConfig: StatisticItem[] = [
  {
    id: 'happy-customers',
    numericValue: 2500,
    suffix: '+',
    displayValue: '2,500+',
    label: 'Happy Customers',
    iconName: 'UsersRound',
    verified: false,
  },
  {
    id: 'banking-partners',
    numericValue: 150,
    suffix: '+',
    displayValue: '150+',
    label: 'Banking & NBFC Partners',
    iconName: 'Handshake',
    verified: false,
  },
  {
    id: 'years-experience',
    numericValue: 7,
    suffix: '+',
    displayValue: '7+',
    label: 'Years of Experience',
    iconName: 'Award',
    verified: false,
  },
];

/**
 * Verified non-numeric service highlights shown in the 3-column strip
 * while reference statistics remain pending business verification.
 */
export const serviceHighlightsFallback = [
  {
    id: 'personalized-guidance',
    title: 'Personalized Guidance',
    subtitle: 'Tailored Loan Assistance',
    iconName: 'UsersRound' as const,
  },
  {
    id: 'all-in-one-solutions',
    title: '11 Loan Categories',
    subtitle: 'Personal & Business Needs',
    iconName: 'Handshake' as const,
  },
  {
    id: 'junagadh-office',
    title: 'Local & Direct Support',
    subtitle: 'Junagadh Office & WhatsApp',
    iconName: 'Award' as const,
  },
];
