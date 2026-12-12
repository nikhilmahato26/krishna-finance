import type { StatisticItem } from '@/types';

export const statisticsConfig: (StatisticItem & {
  iconName: 'UsersRound' | 'Handshake' | 'Award' | 'UserCheck';
})[] = [
  {
    id: 'happy-customers',
    numericValue: 2500,
    suffix: '+',
    displayValue: '2,500+',
    label: 'Happy Customers',
    iconName: 'UsersRound',
    verified: true,
  },
  {
    id: 'years-experience',
    numericValue: 7,
    suffix: '+ Years',
    displayValue: '7+ Years',
    label: 'of Experience',
    iconName: 'Award',
    verified: true,
  },
  {
    id: 'banking-partners',
    numericValue: 150,
    suffix: '+',
    displayValue: '150+',
    label: 'Banking & NBFC Partners',
    iconName: 'Handshake',
    verified: true,
  },
  {
    id: 'direct-dsa-partners',
    numericValue: 180,
    suffix: '+',
    displayValue: '180+',
    label: 'Direct DSA Partners',
    iconName: 'UserCheck',
    verified: true,
  },
];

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
