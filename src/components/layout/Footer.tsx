import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { loanProducts } from '@/config/loanProducts';
import { getEnabledSocialLinks } from '@/config/socialLinks';
import { BrandLogo } from '@/components/common/BrandLogo';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { buildDefaultWhatsAppMessage, buildWhatsAppUrl } from '@/utils/whatsapp';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const enabledSocials = getEnabledSocialLinks();
  const leftColLoans = loanProducts.slice(0, 5);
  const rightColLoans = loanProducts.slice(5);

  return (
    <footer className="bg-gradient-to-b from-[#002B36] to-[#001E29] text-slate-200 pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Brand */}
          <div className="lg:col-span-3 space-y-4">
            <Link to="/" aria-label="Krishna Finance Home" className="inline-block">
              <BrandLogo variant="dark" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              {businessConfig.description}
            </p>
            <a
              href={buildWhatsAppUrl(buildDefaultWhatsAppMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white text-xs font-semibold px-4 py-2 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-base font-bold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Loan Services', to: '/loans' },
                { label: 'EMI Calculator', to: '/emi-calculator' },
                { label: 'Reviews', to: '/reviews' },
                { label: 'DSA Partnership', to: '/dsa-partnership' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#00CFC1] transition-colors"
                  >
                    <span className="text-[#00CFC1]" aria-hidden="true">
                      •
                    </span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Loan Services */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-base font-bold text-white mb-4">
              Loan Services
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              <ul className="space-y-2.5">
                {leftColLoans.map((loan) => (
                  <li key={loan.id}>
                    <Link
                      to={`/loans/${loan.slug}`}
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#00CFC1] transition-colors"
                    >
                      <span className="text-[#00CFC1]" aria-hidden="true">
                        •
                      </span>
                      <span>{loan.shortName}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {rightColLoans.map((loan) => (
                  <li key={loan.id}>
                    <Link
                      to={`/loans/${loan.slug}`}
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#00CFC1] transition-colors"
                    >
                      <span className="text-[#00CFC1]" aria-hidden="true">
                        •
                      </span>
                      <span>{loan.shortName}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-base font-bold text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-300">
              <li>
                <a
                  href={businessConfig.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#00CFC1] transition-colors"
                >
                  <Phone
                    className="w-4 h-4 text-[#00CFC1] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-medium tabular-nums">
                    {businessConfig.phoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={businessConfig.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#00CFC1] transition-colors break-all"
                >
                  <Mail
                    className="w-4 h-4 text-[#00CFC1] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{businessConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={businessConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 hover:text-[#00CFC1] transition-colors"
                >
                  <MapPin
                    className="w-4 h-4 text-[#00CFC1] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>
                    {businessConfig.address.line1}{' '}
                    {businessConfig.address.line2}{' '}
                    {businessConfig.address.line3}{' '}
                    {businessConfig.address.cityPostal}{' '}
                    {businessConfig.address.stateCountry}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-300">
          <div className="flex flex-wrap items-center gap-4">
            {enabledSocials.length > 0 && (
              <div className="flex items-center gap-2.5" aria-label="Social Media Links">
                {enabledSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-[#00875F] text-white text-xs font-bold transition-colors"
                  >
                    {social.label.slice(0, 2).toUpperCase()}
                  </a>
                ))}
              </div>
            )}
            <p>© {currentYear} {businessConfig.name}. All Rights Reserved.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-300">
            <Link to="/privacy-policy" className="hover:text-[#00CFC1] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <Link
              to="/terms-and-conditions"
              className="hover:text-[#00CFC1] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <Link to="/disclaimer" className="hover:text-[#00CFC1] transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
