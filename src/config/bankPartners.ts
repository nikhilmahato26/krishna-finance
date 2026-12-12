import type { BankPartnerItem } from '@/types';

export const bankPartnersConfig: BankPartnerItem[] = [
  {
    id: 'sbi',
    name: 'State Bank of India',
    shortLabel: 'SBI',
    accentColor: '#1C75BC',
    category: 'Public Sector Bank',
    verified: true,
  },
  {
    id: 'hdfc',
    name: 'HDFC Bank',
    shortLabel: 'HDFC BANK',
    accentColor: '#004C8F',
    category: 'Private Sector Bank',
    verified: true,
  },
  {
    id: 'icici',
    name: 'ICICI Bank',
    shortLabel: 'ICICI Bank',
    accentColor: '#9E2A2B',
    category: 'Private Sector Bank',
    verified: true,
  },
  {
    id: 'axis',
    name: 'Axis Bank',
    shortLabel: 'AXIS BANK',
    accentColor: '#97144D',
    category: 'Private Sector Bank',
    verified: true,
  },
  {
    id: 'kotak',
    name: 'Kotak Mahindra Bank',
    shortLabel: 'kotak',
    accentColor: '#003874',
    category: 'Private Sector Bank',
    verified: true,
  },
];

export const partnerSummaryClaim = {
  label: '& 150+ More',
  verified: true,
};

export const getVerifiedBankPartners = (): BankPartnerItem[] =>
  bankPartnersConfig.filter((partner) => partner.verified);
