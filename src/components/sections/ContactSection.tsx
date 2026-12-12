import React from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { buildDefaultWhatsAppMessage, buildWhatsAppUrl } from '@/utils/whatsapp';
import { SectionHeading } from '@/components/common/SectionHeading';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

export const ContactSection: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(buildDefaultWhatsAppMessage());

  return (
    <section
      id="contact-section"
      className="py-14 sm:py-16 bg-[#F5F8FA] border-t border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's Discuss Your Financial Requirements"
          subtitle="Reach Krishna Finance in Junagadh by phone, WhatsApp, email, or visit our office."
          decorated
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Call Us */}
          <a
            href={businessConfig.phoneHref}
            className="group rounded-2xl bg-white border border-slate-200 hover:border-[#00875F]/45 shadow-card p-6 transition-all flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F] group-hover:bg-[#00875F] group-hover:text-white transition-colors">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-[#002B36]">
                Call Us
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-[#00875F] tabular-nums">
                {businessConfig.phoneDisplay}
              </p>
            </div>
            <span className="mt-4 text-xs font-semibold text-[#667085] group-hover:text-[#002B36]">
              Tap to call directly →
            </span>
          </a>

          {/* Email Us */}
          <a
            href={businessConfig.emailHref}
            className="group rounded-2xl bg-white border border-slate-200 hover:border-[#00875F]/45 shadow-card p-6 transition-all flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F] group-hover:bg-[#00875F] group-hover:text-white transition-colors">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-[#002B36]">
                Email Us
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#00875F] break-all">
                {businessConfig.email}
              </p>
            </div>
            <span className="mt-4 text-xs font-semibold text-[#667085] group-hover:text-[#002B36]">
              Send an email enquiry →
            </span>
          </a>

          {/* WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-white border border-slate-200 hover:border-[#00875F]/45 shadow-card p-6 transition-all flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F] group-hover:bg-[#00875F] group-hover:text-white transition-colors">
                <WhatsAppIcon className="w-5 h-5" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-[#002B36]">
                WhatsApp
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-[#00875F] tabular-nums">
                {businessConfig.phoneDisplay}
              </p>
            </div>
            <span className="mt-4 text-xs font-semibold text-[#667085] group-hover:text-[#002B36]">
              Start WhatsApp chat →
            </span>
          </a>

          {/* Visit Our Office */}
          <div className="rounded-2xl bg-white border border-slate-200 shadow-card p-6 flex flex-col justify-between">
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F]">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-[#002B36]">
                Visit Our Office
              </h3>
              <address className="mt-1.5 not-italic text-xs sm:text-[13px] leading-relaxed text-[#475467]">
                <strong className="text-[#002B36] font-semibold">
                  {businessConfig.name}
                </strong>
                <br />
                {businessConfig.address.line1}
                <br />
                {businessConfig.address.line2}
                <br />
                {businessConfig.address.line3}
                <br />
                {businessConfig.address.cityPostal}
                <br />
                {businessConfig.address.stateCountry}
              </address>
            </div>
            <a
              href={businessConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#00875F] hover:underline"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
