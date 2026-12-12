import React from 'react';
import { useParams } from 'react-router-dom';
import { getLoanBySlug } from '@/config/loanProducts';
import { LoanDetailsTemplate } from '@/components/loans/LoanDetailsTemplate';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const LoanDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const loan = slug ? getLoanBySlug(slug) : undefined;

  if (!loan) {
    return <NotFoundPage />;
  }

  return <LoanDetailsTemplate loan={loan} />;
};

export default LoanDetailPage;
