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
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.563c-1.108-4.017-3.91-6.065-8.33-6.096-2.968.022-5.176.947-6.565 2.752-1.287 1.673-1.954 4.104-1.981 7.224.027 3.122.694 5.553 1.98 7.226 1.389 1.805 3.598 2.73 6.566 2.752 2.752-.02 4.65-.694 6.153-2.184 1.61-1.595 1.56-3.562 1.033-4.78-.342-.791-.962-1.434-1.787-1.883-.206 1.567-.71 2.797-1.495 3.666-.972 1.076-2.341 1.662-4.073 1.744-1.367.065-2.663-.261-3.653-.919-1.158-.769-1.856-1.94-1.915-3.214-.061-1.329.476-2.55 1.512-3.44.971-.834 2.309-1.309 3.978-1.411 1.199-.074 2.333-.026 3.385.138-.154-.84-.445-1.482-.87-1.92-.556-.572-1.377-.866-2.444-.875h-.033c-1.189 0-2.14.43-2.754 1.244l-1.72-1.273C6.893 5.293 8.436 4.5 10.35 4.5h.045c2.99.024 4.864 1.815 5.134 5.146.155.064.307.133.455.207 1.283.64 2.257 1.608 2.796 2.855.774 1.792.842 4.614-1.433 6.868-1.936 1.919-4.375 2.799-7.959 2.825l.001-.001h-.002Zm-2.536-7.705c.044.95.887 1.691 2.275 1.624 1.842-.087 2.86-1.209 3.112-3.428-.76-.153-1.577-.23-2.43-.23-.268 0-.54.009-.813.026-1.604.099-2.182.931-2.144 2.008Z" />
        </svg>
      );
    default:
      return null;
  }
};

const socialColors: Record<string, string> = {
  instagram: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]',
  facebook: 'bg-[#1877F2]',
  threads: 'bg-[#0A0A0A] border border-white/25',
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
