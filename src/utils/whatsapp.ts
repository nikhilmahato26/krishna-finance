import { businessConfig } from '@/config/business';
import type { DSAPartnershipFormValues, LoanEnquiryFormValues } from '@/types';
import { formatAmountWithUnit, formatINR } from '@/utils/currencyFormatter';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${businessConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildDefaultWhatsAppMessage(): string {
  return 'Hello Krishna Finance, I would like to enquire about your loan and financial services.';
}

export function buildLoanEnquiryMessage(values: LoanEnquiryFormValues): string {
  const numericAmount = Number(values.amountRequired);
  const formattedAmount = formatAmountWithUnit(numericAmount, values.amountUnit);

  return [
    'Hello Krishna Finance,',
    '',
    'I would like to enquire about a loan.',
    '',
    `Name: ${values.fullName.trim()}`,
    `Mobile Number: ${values.mobileNumber.trim()}`,
    `Loan Type: ${values.loanType}`,
    `Amount Required: ${formattedAmount}`,
    `City: ${values.city.trim()}`,
    '',
    'Please share further details regarding available loan options and the application process.',
    '',
    'Thank you.',
  ].join('\n');
}

export function buildEMIEnquiryMessage(params: {
  loanAmount: number;
  annualRate: number;
  tenureYears: number;
  monthlyEmi: number;
}): string {
  return [
    'Hello Krishna Finance,',
    '',
    'I used the EMI Calculator on your website and would like to explore loan options for these details:',
    '',
    `Loan Amount: ${formatINR(params.loanAmount)}`,
    `Illustrative Interest Rate: ${params.annualRate}% p.a.`,
    `Tenure: ${params.tenureYears} ${params.tenureYears === 1 ? 'Year' : 'Years'}`,
    `Estimated Monthly EMI: ${formatINR(params.monthlyEmi)}`,
    '',
    'Please share available loan options and next steps.',
    '',
    'Thank you.',
  ].join('\n');
}

export function buildDSAPartnershipDirectMessage(): string {
  return [
    'Hello Krishna Finance,',
    '',
    'I am interested in becoming a Direct DSA Partner.',
    '',
    'Please share the partnership details and onboarding process.',
    '',
    'Thank you.',
  ].join('\n');
}

export function buildDSAPartnershipFormMessage(
  values: DSAPartnershipFormValues
): string {
  const infoText = values.additionalInfo?.trim() || 'Not provided';

  return [
    'Hello Krishna Finance,',
    '',
    'I am interested in becoming a Direct DSA Partner.',
    '',
    `Name: ${values.fullName.trim()}`,
    `Mobile: ${values.mobileNumber.trim()}`,
    `Email: ${values.email.trim()}`,
    `City: ${values.city.trim()}`,
    `State: ${values.state.trim()}`,
    `Profession: ${values.currentProfession.trim()}`,
    `Experience: ${values.experience}`,
    `Additional Information: ${infoText}`,
    '',
    'Please share the partnership details and onboarding process.',
    '',
    'Thank you.',
  ].join('\n');
}

export function openWhatsAppChat(message: string): void {
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}
