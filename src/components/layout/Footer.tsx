import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { loanProducts } from '@/config/loanProducts';
import { getEnabledSocialLinks } from '@/config/socialLinks';
import { BrandLogo } from '@/components/common/BrandLogo';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { buildDefaultWhatsAppMessage, buildWhatsAppUrl } from '@/utils/whatsapp';

const SocialBadgeIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81ZM10 15V9l5.2 3-5.2 3Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z" />
        </svg>
      );
    default:
      return null;
  }
};

const socialColors: Record<string, string> = {
  instagram: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]',
  facebook: 'bg-[#1877F2]',
  youtube: 'bg-[#FF0000]',
  linkedin: 'bg-[#0A66C2]',
};

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const enabledSocials = getEnabledSocialLinks();
  const leftColLoans = loanProducts.slice(0, 6);
  const rightColLoans = loanProducts.slice(6);
  const whatsappUrl = buildWhatsAppUrl(buildDefaultWhatsAppMessage());

  return (
    <footer className="bg-gradient-to-b from-[#002B36] to-[#001E29] text-slate-200 pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        {/* Top Footer Brand + Prominent WhatsApp Number Pill (matching mobile reference) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-white/10">
          <Link to="/" aria-label="Krishna Finance Home" className="inline-block">
            <BrandLogo variant="dark" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-bold text-sm px-5 py-2.5 shadow-md transition-colors tabular-nums self-start sm:self-auto"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>{businessConfig.phoneDisplay}</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Description */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-base font-bold text-white">
              About Krishna Finance
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              {businessConfig.description}
            </p>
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
                      ›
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
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              <ul className="space-y-2.5">
                {leftColLoans.map((loan) => (
                  <li key={loan.id}>
                    <Link
                      to={`/loans/${loan.slug}`}
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#00CFC1] transition-colors"
                    >
                      <span className="text-[#00CFC1]" aria-hidden="true">
                        ›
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
                        ›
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

        {/* Bottom Bar: Social Icons + Legal Links + Copyright */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-300">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Krishna Finance WhatsApp"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white hover:scale-105 transition-transform shadow-sm"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>

            {enabledSocials.map((social) => {
              const hasRealUrl = social.url.trim().length > 0;
              return hasRealUrl ? (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-white hover:scale-105 transition-transform shadow-sm ${
                    socialColors[social.id] ?? 'bg-white/15'
                  }`}
                >
                  <SocialBadgeIcon id={social.id} />
                </a>
              ) : (
                <Link
                  key={social.id}
                  to="/contact"
                  aria-label={`${social.label} — Contact Krishna Finance`}
                  title={`${social.label} profile coming soon`}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-white hover:scale-105 transition-transform shadow-sm ${
                    socialColors[social.id] ?? 'bg-white/15'
                  }`}
                >
                  <SocialBadgeIcon id={social.id} />
                </Link>
              );
            })}
          </div>

          <p className="text-center">
            © {currentYear} {businessConfig.name}. All Rights Reserved.
          </p>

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
