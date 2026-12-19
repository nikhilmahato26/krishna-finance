export interface NetworkPillarItem {
  id:
    | 'public-sector'
    | 'private-sector'
    | 'nbfc-partners'
    | 'loan-options'
    | 'competitive-rates'
    | 'easy-process';
  title: string;
  tone: 'blue' | 'mint';
}

export const financialNetworkConfig = {
  subtitle:
    'We help you explore a wide range of loan options through our channel-partner network with leading banks & NBFCs.',
  pillars: [
    {
      id: 'public-sector',
      title: 'Leading Public Sector Banks',
      tone: 'blue',
    },
    {
      id: 'private-sector',
      title: 'Top Private Sector Banks',
      tone: 'mint',
    },
    {
      id: 'nbfc-partners',
      title: 'Reputed NBFC Partners',
      tone: 'blue',
    },
    {
      id: 'loan-options',
      title: 'Multiple Loan Options',
      tone: 'blue',
    },
    {
      id: 'competitive-rates',
      title: 'Competitive Interest Rates',
      tone: 'mint',
    },
    {
      id: 'easy-process',
      title: 'Quick & Easy Process',
      tone: 'blue',
    },
  ] as NetworkPillarItem[],
  summaryHeadlinePrefix: 'We work with ',
  summaryHeadlineHighlight: '150+ Banking & NBFC Partners',
  summarySubtext: 'to help you find the right loan solution for your needs.',
  disclosure:
    'Krishna Finance operates as an independent financial services facilitator and is not owned or endorsed by any listed institution.',
} as const;
