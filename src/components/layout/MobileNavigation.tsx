import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, PhoneCall, X } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { loanProducts } from '@/config/loanProducts';
import { BrandLogo } from '@/components/common/BrandLogo';
import { LoanIcon } from '@/components/common/LoanIcon';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { useLoanEnquiry } from '@/hooks/useLoanEnquiry';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  isOpen,
  onClose,
}) => {
  const [loansExpanded, setLoansExpanded] = useState(false);
  const { pathname } = useLocation();
  const { navigateToLoanForm } = useLoanEnquiry();

  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'EMI Calculator', to: '/emi-calculator' },
    { label: 'DSA Partnership', to: '/dsa-partnership' },
    { label: 'Reviews', to: '/reviews' },
    { label: 'Contact Us', to: '/contact' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#001E29]/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
              <Link to="/" onClick={onClose} aria-label="Krishna Finance Home">
                <BrandLogo compact />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#002B36] hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00875F]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
              {navItems.slice(0, 2).map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-lg text-[15px] font-semibold transition-colors ${
                    pathname === item.to
                      ? 'bg-[#E8F8F3] text-[#00875F]'
                      : 'text-[#101828] hover:bg-[#F5F8FA]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* Loan Services Accordion */}
              <div className="rounded-lg border border-slate-200/80 overflow-hidden my-1">
                <button
                  type="button"
                  onClick={() => setLoansExpanded((prev) => !prev)}
                  aria-expanded={loansExpanded}
                  className={`w-full flex items-center justify-between px-3.5 py-3 text-[15px] font-semibold transition-colors ${
                    pathname.startsWith('/loans')
                      ? 'bg-[#E8F8F3] text-[#00875F]'
                      : 'text-[#101828] hover:bg-[#F5F8FA]'
                  }`}
                >
                  <span>Loan Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      loansExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {loansExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden bg-[#F5F8FA] border-t border-slate-200/70"
                    >
                      <div className="p-2 space-y-0.5">
                        <Link
                          to="/loans"
                          className="block px-3 py-2 rounded-md text-xs font-bold uppercase tracking-wider text-[#00875F] hover:bg-white"
                        >
                          All Loan Services →
                        </Link>
                        {loanProducts.map((loan) => (
                          <Link
                            key={loan.id}
                            to={`/loans/${loan.slug}`}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                              pathname === `/loans/${loan.slug}`
                                ? 'bg-white text-[#00875F] font-semibold'
                                : 'text-[#101828] hover:bg-white'
                            }`}
                          >
                            <LoanIcon
                              name={loan.iconName}
                              className="w-4 h-4 text-[#00875F] shrink-0"
                            />
                            <span>{loan.shortName}</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navItems.slice(2).map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-lg text-[15px] font-semibold transition-colors ${
                    pathname === item.to
                      ? 'bg-[#E8F8F3] text-[#00875F]'
                      : 'text-[#101828] hover:bg-[#F5F8FA]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t border-slate-200 bg-[#F5F8FA] space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigateToLoanForm();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold px-5 py-3 text-sm shadow-sm transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Apply for Loan</span>
              </button>
              <a
                href={businessConfig.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#002B36]/20 bg-white hover:bg-slate-50 text-[#002B36] font-semibold px-5 py-3 text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#00875F]" aria-hidden="true" />
                <span>Call {businessConfig.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
