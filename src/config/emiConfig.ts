export const emiConfig = {
  amount: {
    min: 100_000, // ₹1 Lakh
    max: 100_000_000, // ₹10 Crore
    default: 5_000_000, // ₹50 Lakh
    step: 50_000,
    minLabel: '₹1 Lakh',
    maxLabel: '₹10 Cr',
  },
  rate: {
    min: 7,
    max: 36, // Configured up to 36% per business requirement
    default: 9.5,
    step: 0.05,
    minLabel: '7%',
    maxLabel: '36%',
  },
  tenure: {
    min: 1,
    max: 30,
    default: 10,
    step: 1,
    minLabel: '1 Year',
    maxLabel: '30 Years',
  },
  disclaimer:
    'The EMI shown is an illustrative estimate based on the selected loan amount, interest rate and tenure. Actual interest rates, fees, eligibility and repayment terms depend on the respective lender.',
} as const;
