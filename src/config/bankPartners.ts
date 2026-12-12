import type { BankPartnerItem } from '@/types';

/**
 * Banking and NBFC partner information from the supplied reference.
 * Set `verified: true` only after confirming formal commercial agreements
 * and trademark display authorization for each institution.
 */
export const bankPartnersConfig: BankPartnerItem[] = [
  {
    id: 'sbi',
    name: 'State Bank of India',
    shortLabel: 'SBI',
    accentColor: '#1D4ED8',
    category: 'Public Sector Bank',
    verified: false,
  },
  {
    id: 'hdfc',
    name: 'HDFC Bank',
    shortLabel: 'HDFC BANK',
    accentColor: '#0B3B8C',
    category: 'Private Sector Bank',
    verified: false,
  },
  {
    id: 'icici',
    name: 'ICICI Bank',
    shortLabel: 'ICICI Bank',
    accentColor: '#B45309',
    category: 'Private Sector Bank',
    verified: false,
  },
  {
    id: 'axis',
    name: 'Axis Bank',
    shortLabel: 'AXIS BANK',
    accentColor: '#97144D',
    category: 'Private Sector Bank',
    verified: false,
  },
  {
    id: 'kotak',
    name: 'Kotak Mahindra Bank',
    shortLabel: 'kotak',
    accentColor: '#DC2626',
    category: 'Private Sector Bank',
    verified: false,
  },
];

export const partnerSummaryClaim = {
  label: '& 150+ More',
  verified: false,
};

export const getVerifiedBankPartners = (): BankPartnerItem[] =>
  bankPartnersConfig.filter((partner) => partner.verified);
