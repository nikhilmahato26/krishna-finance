import { describe, expect, it } from 'vitest';
import { calculateEMI } from '@/utils/emiCalculator';
import {
  convertAmountToINR,
  convertINRToBestUnit,
  formatAmountWithUnit,
  formatINR,
} from '@/utils/currencyFormatter';
import {
  buildDSAPartnershipFormMessage,
  buildLoanEnquiryMessage,
  buildWhatsAppUrl,
} from '@/utils/whatsapp';
import { dsaPartnershipSchema, loanEnquirySchema } from '@/utils/validation';

describe('EMI Calculator math', () => {
  it('computes accurate monthly EMI for ₹50,00,000 at 9.5% over 10 years', () => {
    const res = calculateEMI(5_000_000, 9.5, 10);
    expect(res.tenureMonths).toBe(120);
    expect(res.monthlyEmi).toBe(64699);
    expect(res.principal).toBe(5_000_000);
    expect(res.totalPayable).toBeGreaterThan(5_000_000);
    expect(res.totalInterest).toBe(res.totalPayable - res.principal);
  });

  it('handles 0% interest safely without NaN', () => {
    const res = calculateEMI(1_200_000, 0, 1);
    expect(res.monthlyEmi).toBe(100_000);
    expect(res.totalInterest).toBe(0);
    expect(res.totalPayable).toBe(1_200_000);
    expect(res.principalPercentage).toBe(100);
  });

  it('supports rates up to 36% per annum accurately', () => {
    const res = calculateEMI(1_000_000, 36, 5);
    expect(res.monthlyEmi).toBeGreaterThan(36000);
    expect(Number.isFinite(res.totalPayable)).toBe(true);
  });
});

describe('Indian currency formatting and unit conversions', () => {
  it('formats INR using Indian lakh/crore grouping', () => {
    expect(formatINR(5_000_000)).toBe('₹50,00,000');
    expect(formatINR(100_000_000)).toBe('₹10,00,00,000');
  });

  it('converts Thousand, Lakh, and Crore into exact INR', () => {
    expect(convertAmountToINR(50, 'Thousand')).toBe(50_000);
    expect(convertAmountToINR(50, 'Lakh')).toBe(5_000_000);
    expect(convertAmountToINR(2.5, 'Crore')).toBe(25_000_000);
    expect(formatAmountWithUnit(50, 'Lakh')).toBe('₹50,00,000 (50 Lakh)');
  });

  it('picks the cleanest unit when transferring from EMI calculator', () => {
    expect(convertINRToBestUnit(5_000_000)).toEqual({ amount: '50', unit: 'Lakh' });
    expect(convertINRToBestUnit(15_000_000)).toEqual({ amount: '1.5', unit: 'Crore' });
    expect(convertINRToBestUnit(75_000)).toEqual({ amount: '75', unit: 'Thousand' });
  });
});

describe('Form validation and WhatsApp payload generation', () => {
  it('validates Indian mobile numbers and rejects invalid inputs', () => {
    const valid = loanEnquirySchema.safeParse({
      fullName: 'Aarav Mehta',
      mobileNumber: '+91 99259 92507',
      loanType: 'Home Loan',
      amountRequired: '50',
      amountUnit: 'Lakh',
      city: 'Junagadh',
      consent: true,
    });
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data.mobileNumber).toBe('9925992507');
    }

    const invalidMobile = loanEnquirySchema.safeParse({
      fullName: 'Aarav Mehta',
      mobileNumber: '12345',
      loanType: 'Home Loan',
      amountRequired: '50',
      amountUnit: 'Lakh',
      city: 'Junagadh',
      consent: true,
    });
    expect(invalidMobile.success).toBe(false);
  });

  it('validates DSA partnership form values', () => {
    const validDsa = dsaPartnershipSchema.safeParse({
      fullName: 'Rohan Desai',
      mobileNumber: '9876543210',
      email: 'rohan@example.com',
      city: 'Junagadh',
      state: 'Gujarat',
      currentProfession: 'Tax Consultant',
      experience: '3–5 years',
      additionalInfo: 'Serving SME clients',
      consent: true,
    });
    expect(validDsa.success).toBe(true);
  });

  it('builds URL-encoded WhatsApp enquiry links to 919925992507', () => {
    const msg = buildLoanEnquiryMessage({
      fullName: 'Aarav Mehta',
      mobileNumber: '9876543210',
      loanType: 'Business Loan',
      amountRequired: '25',
      amountUnit: 'Lakh',
      city: 'Junagadh',
      consent: true,
    });
    expect(msg).toContain('Name: Aarav Mehta');
    expect(msg).toContain('Loan Type: Business Loan');
    expect(msg).toContain('₹25,00,000 (25 Lakh)');

    const url = buildWhatsAppUrl(msg);
    expect(url.startsWith('https://wa.me/919925992507?text=')).toBe(true);

    const dsaMsg = buildDSAPartnershipFormMessage({
      fullName: 'Rohan Desai',
      mobileNumber: '9876543210',
      email: 'rohan@example.com',
      city: 'Junagadh',
      state: 'Gujarat',
      currentProfession: 'Tax Consultant',
      experience: '3–5 years',
      additionalInfo: '',
      consent: true,
    });
    expect(dsaMsg).toContain('Experience: 3–5 years');
    expect(dsaMsg).toContain('Additional Information: Not provided');
  });
});
