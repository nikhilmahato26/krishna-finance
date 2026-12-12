export type AmountUnit = 'Thousand' | 'Lakh' | 'Crore';

export type LoanIconName =
  | 'UserRound'
  | 'House'
  | 'BriefcaseBusiness'
  | 'Building2'
  | 'CarFront'
  | 'GraduationCap'
  | 'Store'
  | 'Gem'
  | 'Construction'
  | 'Layers3'
  | 'CircleDollarSign';

export interface LoanFAQ {
  question: string;
  answer: string;
}

export interface LoanProduct {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  iconName: LoanIconName;
  showInQuickNav: boolean;
  shortDescription: string;
  heroTagline: string;
  overview: string;
  commonPurposes: string[];
  eligibilityConsiderations: string[];
  documentationExamples: string[];
  faqs: LoanFAQ[];
  relatedSlugs: string[];
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
}

export interface StatisticItem {
  id: string;
  numericValue: number;
  suffix: string;
  displayValue: string;
  label: string;
  iconName: 'UsersRound' | 'Handshake' | 'Award' | 'UserCheck';
  verified: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  location?: string;
  rating: number;
  review: string;
  verified: boolean;
  hasPermission: boolean;
}

export interface BankPartnerItem {
  id: string;
  name: string;
  shortLabel: string;
  accentColor: string;
  category: 'Public Sector Bank' | 'Private Sector Bank';
  verified: boolean;
}

export interface SocialLinkItem {
  id: 'instagram' | 'facebook' | 'linkedin' | 'youtube';
  label: string;
  url: string;
  enabled: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface LoanEnquiryFormValues {
  fullName: string;
  mobileNumber: string;
  loanType: string;
  amountRequired: string;
  amountUnit: AmountUnit;
  city: string;
  consent: boolean;
}

export interface DSAPartnershipFormValues {
  fullName: string;
  mobileNumber: string;
  email: string;
  city: string;
  state: string;
  currentProfession: string;
  experience:
    | 'Fresher'
    | 'Less than 1 year'
    | '1–3 years'
    | '3–5 years'
    | 'More than 5 years';
  additionalInfo?: string;
  consent: boolean;
}

export interface EMICalculationResult {
  principal: number;
  annualRatePercent: number;
  tenureYears: number;
  tenureMonths: number;
  monthlyEmi: number;
  totalInterest: number;
  totalPayable: number;
  principalPercentage: number;
  interestPercentage: number;
}
