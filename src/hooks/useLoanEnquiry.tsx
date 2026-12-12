import React, { createContext, useCallback, useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { AmountUnit } from '@/types';
import { convertINRToBestUnit } from '@/utils/currencyFormatter';

export interface LoanPrefillState {
  loanType?: string;
  amountRequired?: string;
  amountUnit?: AmountUnit;
  nonce: number;
}

interface LoanEnquiryContextValue {
  prefill: LoanPrefillState | null;
  navigateToLoanForm: (options?: {
    loanType?: string;
    inrAmount?: number;
  }) => void;
  navigateToEMICalculator: () => void;
}

const LoanEnquiryContext = createContext<LoanEnquiryContextValue | null>(null);

export const LoanEnquiryProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [prefill, setPrefill] = useState<LoanPrefillState | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToElement = useCallback((elementId: string) => {
    const attemptScroll = (triesLeft: number) => {
      const target = document.getElementById(elementId);
      if (target) {
        const yOffset = -88;
        const y = target.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        return;
      }
      if (triesLeft > 0) {
        window.setTimeout(() => attemptScroll(triesLeft - 1), 60);
      }
    };
    window.setTimeout(() => attemptScroll(12), 30);
  }, []);

  const navigateToLoanForm = useCallback(
    (options?: { loanType?: string; inrAmount?: number }) => {
      if (options?.loanType || options?.inrAmount) {
        const converted = options.inrAmount
          ? convertINRToBestUnit(options.inrAmount)
          : undefined;
        setPrefill({
          loanType: options.loanType,
          amountRequired: converted?.amount,
          amountUnit: converted?.unit,
          nonce: Date.now(),
        });
      }

      if (location.pathname !== '/') {
        navigate('/#apply-loan');
        scrollToElement('apply-loan');
      } else {
        scrollToElement('apply-loan');
      }
    },
    [location.pathname, navigate, scrollToElement]
  );

  const navigateToEMICalculator = useCallback(() => {
    const existingCalc = document.getElementById('emi-calculator');
    if (existingCalc) {
      scrollToElement('emi-calculator');
      return;
    }
    navigate('/emi-calculator');
  }, [navigate, scrollToElement]);

  return (
    <LoanEnquiryContext.Provider
      value={{ prefill, navigateToLoanForm, navigateToEMICalculator }}
    >
      {children}
    </LoanEnquiryContext.Provider>
  );
};

export function useLoanEnquiry() {
  const ctx = useContext(LoanEnquiryContext);
  if (!ctx) {
    throw new Error('useLoanEnquiry must be used inside LoanEnquiryProvider');
  }
  return ctx;
}
