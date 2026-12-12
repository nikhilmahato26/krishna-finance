import type { EMICalculationResult } from '@/types';

/**
 * Computes monthly EMI and repayment breakdown using the standard reducing-balance formula:
 *   EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
 * Safely handles 0% annual interest rates and invalid/non-positive inputs.
 * Internal arithmetic maintains full floating-point precision; display values are rounded.
 */
export function calculateEMI(
  principal: number,
  annualRatePercent: number,
  tenureYears: number
): EMICalculationResult {
  const safePrincipal = Number.isFinite(principal) && principal > 0 ? principal : 0;
  const safeRate = Number.isFinite(annualRatePercent) && annualRatePercent >= 0 ? annualRatePercent : 0;
  const safeYears = Number.isFinite(tenureYears) && tenureYears > 0 ? tenureYears : 1;

  const tenureMonths = Math.max(1, Math.round(safeYears * 12));

  if (safePrincipal === 0) {
    return {
      principal: 0,
      annualRatePercent: safeRate,
      tenureYears: safeYears,
      tenureMonths,
      monthlyEmi: 0,
      totalInterest: 0,
      totalPayable: 0,
      principalPercentage: 100,
      interestPercentage: 0,
    };
  }

  let exactMonthlyEmi: number;
  if (safeRate === 0) {
    exactMonthlyEmi = safePrincipal / tenureMonths;
  } else {
    const monthlyRate = safeRate / 12 / 100;
    const growthFactor = Math.pow(1 + monthlyRate, tenureMonths);
    exactMonthlyEmi =
      (safePrincipal * monthlyRate * growthFactor) / (growthFactor - 1);
  }

  const exactTotalPayable = exactMonthlyEmi * tenureMonths;

  const roundedPrincipal = Math.round(safePrincipal);
  const roundedMonthlyEmi = Math.round(exactMonthlyEmi);
  const roundedTotalPayable = Math.round(exactTotalPayable);
  const roundedTotalInterest = Math.max(0, roundedTotalPayable - roundedPrincipal);

  const principalPercentage =
    exactTotalPayable > 0
      ? Math.round((safePrincipal / exactTotalPayable) * 1000) / 10
      : 100;
  const interestPercentage = Math.max(
    0,
    Math.round((100 - principalPercentage) * 10) / 10
  );

  return {
    principal: roundedPrincipal,
    annualRatePercent: safeRate,
    tenureYears: safeYears,
    tenureMonths,
    monthlyEmi: roundedMonthlyEmi,
    totalInterest: roundedTotalInterest,
    totalPayable: roundedTotalPayable,
    principalPercentage,
    interestPercentage,
  };
}
