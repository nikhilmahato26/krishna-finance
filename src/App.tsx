import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { MainLayout } from '@/components/layout/MainLayout';
import { LoanEnquiryProvider } from '@/hooks/useLoanEnquiry';

const HomePage = lazy(() => import('@/pages/HomePage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const LoansPage = lazy(() => import('@/pages/LoansPage'));
const LoanDetailPage = lazy(() => import('@/pages/LoanDetailPage'));
const EMICalculatorPage = lazy(() => import('@/pages/EMICalculatorPage'));
const DSAPartnershipPage = lazy(() => import('@/pages/DSAPartnershipPage'));
const ReviewsPage = lazy(() => import('@/pages/ReviewsPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const PrivacyPolicyPage = lazy(() => import('@/pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('@/pages/TermsPage'));
const DisclaimerPage = lazy(() => import('@/pages/DisclaimerPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

const PageFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-white">
    <div className="flex flex-col items-center gap-3">
      <div className="h-9 w-9 rounded-full border-4 border-[#E8F8F3] border-t-[#00875F] animate-spin" />
      <p className="text-xs font-semibold text-[#667085]">Loading page…</p>
    </div>
  </div>
);

export function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <LoanEnquiryProvider>
          <ScrollToTop />
          <MainLayout>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/loans" element={<LoansPage />} />
                <Route path="/loans/:slug" element={<LoanDetailPage />} />
                <Route path="/emi-calculator" element={<EMICalculatorPage />} />
                <Route
                  path="/dsa-partnership"
                  element={<DSAPartnershipPage />}
                />
                <Route path="/reviews" element={<ReviewsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route
                  path="/terms-and-conditions"
                  element={<TermsPage />}
                />
                <Route path="/disclaimer" element={<DisclaimerPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </MainLayout>
        </LoanEnquiryProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
