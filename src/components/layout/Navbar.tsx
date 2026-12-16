import React, { useCallback, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { LoanDropdown } from '@/components/layout/LoanDropdown';
import { MobileNavigation } from '@/components/layout/MobileNavigation';
import { useLoanEnquiry } from '@/hooks/useLoanEnquiry';

export const Navbar: React.FC = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const { pathname } = useLocation();
  const { navigateToLoanForm } = useLoanEnquiry();

  const openDropdown = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
    }, 140);
  };

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const isLoansActive = pathname === '/loans' || pathname.startsWith('/loans/');

  const linkClass = (active: boolean) =>
    `relative py-2 text-[13.5px] xl:text-[14.5px] font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00875F] rounded-md px-0.5 xl:px-1 ${
      active
        ? 'text-[#002B36]'
        : 'text-[#475467] hover:text-[#00875F]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[44px_1fr_44px] md:flex h-[80px] min-[390px]:h-[86px] lg:h-[86px] items-center md:justify-between gap-2 xl:gap-4">
          {/* Left spacer on mobile to mathematically center logo */}
          <div className="w-11 md:hidden" aria-hidden="true" />

          {/* Brand Logo (centered and large on mobile, left-aligned on md+) */}
          <Link
            to="/"
            aria-label="Krishna Finance - All-in-One Financial Services"
            className="flex justify-center md:justify-start min-w-0 md:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00875F] rounded-lg"
          >
            <BrandLogo variant="light" mobileLargeCentered />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-3 xl:gap-6"
          >
            <Link to="/" className={linkClass(pathname === '/')}>
              Home
              {pathname === '/' && (
                <span
                  aria-hidden="true"
                  className="absolute left-1 right-1 bottom-0 h-[2.5px] rounded-full bg-[#00875F]"
                />
              )}
            </Link>

            <Link to="/about" className={linkClass(pathname === '/about')}>
              About Us
              {pathname === '/about' && (
                <span
                  aria-hidden="true"
                  className="absolute left-1 right-1 bottom-0 h-[2.5px] rounded-full bg-[#00875F]"
                />
              )}
            </Link>

            {/* Loan Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 ${linkClass(isLoansActive)} cursor-pointer`}
              >
                <span>Loan Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    dropdownOpen ? 'rotate-180 text-[#00875F]' : ''
                  }`}
                  aria-hidden="true"
                />
                {isLoansActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-1 right-1 bottom-0 h-[2.5px] rounded-full bg-[#00875F]"
                  />
                )}
              </button>
              <LoanDropdown
                isOpen={dropdownOpen}
                onClose={() => setDropdownOpen(false)}
                activePath={pathname}
              />
            </div>

            <Link
              to="/emi-calculator"
              className={linkClass(pathname === '/emi-calculator')}
            >
              EMI Calculator
              {pathname === '/emi-calculator' && (
                <span
                  aria-hidden="true"
                  className="absolute left-1 right-1 bottom-0 h-[2.5px] rounded-full bg-[#00875F]"
                />
              )}
            </Link>

            <Link to="/reviews" className={linkClass(pathname === '/reviews')}>
              Reviews
              {pathname === '/reviews' && (
                <span
                  aria-hidden="true"
                  className="absolute left-1 right-1 bottom-0 h-[2.5px] rounded-full bg-[#00875F]"
                />
              )}
            </Link>

            <Link to="/contact" className={linkClass(pathname === '/contact')}>
              Contact Us
              {pathname === '/contact' && (
                <span
                  aria-hidden="true"
                  className="absolute left-1 right-1 bottom-0 h-[2.5px] rounded-full bg-[#00875F]"
                />
              )}
            </Link>
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigateToLoanForm()}
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] active:scale-[0.99] text-white font-semibold text-[13px] xl:text-sm px-4 xl:px-5 py-2.5 shadow-sm transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CFC1] focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Apply for Loan</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#002B36] hover:bg-[#F5F8FA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00875F]"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <MobileNavigation isOpen={mobileOpen} onClose={closeMobile} />
    </header>
  );
};
