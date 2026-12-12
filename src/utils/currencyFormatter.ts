import type { AmountUnit } from '@/types';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export function formatINR(amount: number, includeSymbol = true): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  const formatted = inrFormatter.format(safe);
  return includeSymbol ? `₹${formatted}` : formatted;
}

const UNIT_MULTIPLIER: Record<AmountUnit, number> = {
  Thousand: 1_000,
  Lakh: 100_000,
  Crore: 10_000_000,
};

export function convertAmountToINR(value: number, unit: AmountUnit): number {
  if (!Number.isFinite(value) || value <= 0) {
    return 0;
  }
  return Math.round(value * UNIT_MULTIPLIER[unit]);
}

export function formatAmountWithUnit(value: number, unit: AmountUnit): string {
  const inr = convertAmountToINR(value, unit);
  if (inr <= 0) return '₹0';
  const cleanValue = Number.isInteger(value)
    ? value.toLocaleString('en-IN')
    : Number(value.toFixed(2)).toLocaleString('en-IN');
  return `${formatINR(inr)} (${cleanValue} ${unit})`;
}

export function convertINRToBestUnit(inrAmount: number): {
  amount: string;
  unit: AmountUnit;
} {
  if (!Number.isFinite(inrAmount) || inrAmount <= 0) {
    return { amount: '50', unit: 'Lakh' };
  }

  if (inrAmount >= 10_000_000) {
    const crores = inrAmount / 10_000_000;
    return {
      amount: Number.isInteger(crores) ? String(crores) : Number(crores.toFixed(2)).toString(),
      unit: 'Crore',
    };
  }

  if (inrAmount >= 100_000) {
    const lakhs = inrAmount / 100_000;
    return {
      amount: Number.isInteger(lakhs) ? String(lakhs) : Number(lakhs.toFixed(2)).toString(),
      unit: 'Lakh',
    };
  }

  const thousands = inrAmount / 1_000;
  return {
    amount: Number.isInteger(thousands) ? String(thousands) : Number(thousands.toFixed(2)).toString(),
    unit: 'Thousand',
  };
}
