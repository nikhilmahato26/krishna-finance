import React from 'react';
import { MessageSquareQuote, ShieldCheck, Star } from 'lucide-react';
import { getPublishedTestimonials } from '@/config/testimonials';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { BankPartnersSection } from '@/components/sections/BankPartnersSection';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { buildDefaultWhatsAppMessage, buildWhatsAppUrl } from '@/utils/whatsapp';

export const ReviewsPage: React.FC = () => {
  const testimonials = getPublishedTestimonials();
  const whatsappUrl = buildWhatsAppUrl(buildDefaultWhatsAppMessage());

  return (
    <>
      <SEO
        title="Customer Reviews | Krishna Finance Junagadh"
        description="Read verified customer experiences and review Krishna Finance's loan facilitation services in Junagadh, Gujarat."
        keywords={['Krishna Finance reviews', 'Junagadh loan consultant reviews']}
        path="/reviews"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Reviews', path: '/reviews' },
        ]}
      />

      <PageHeader
        eyebrow="Client Experiences"
        title="Customer Reviews"
        subtitle="Real Experiences. Real Satisfaction."
        breadcrumbs={[{ label: 'Reviews' }]}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl bg-white border border-slate-200 shadow-card p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-4">
                      <div
                        aria-hidden="true"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#002B36] text-[#00CFC1] font-heading font-bold"
                      >
                        {item.initials}
                      </div>
                      <div>
                        <h2 className="font-heading text-base font-bold text-[#002B36]">
                          {item.name}
                        </h2>
                        <div
                          className="flex items-center gap-0.5 mt-0.5"
                          aria-label={`${item.rating} out of 5 stars`}
                        >
                          {Array.from({ length: item.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="w-4 h-4 fill-amber-400 text-amber-400"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <blockquote className="text-sm leading-relaxed text-[#475467]">
                      “{item.review}”
                    </blockquote>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-[#F5F8FA] p-8 text-center space-y-4">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F8F3] text-[#00875F]">
                <MessageSquareQuote className="w-7 h-7" aria-hidden="true" />
              </span>
              <h2 className="font-heading text-2xl font-extrabold text-[#002B36]">
                Verified Reviews Pending Confirmation
              </h2>
              <p className="text-sm sm:text-base text-[#475467] leading-relaxed">
                Krishna Finance publishes client testimonials only after
                verifying their authenticity and receiving direct permission
                from the client. We never fabricate reviews or display stock
                portraits as customer profiles.
              </p>
              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-6 py-3 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Share Your Experience on WhatsApp</span>
                </a>
              </div>
            </div>
          )}

          <div className="pt-8 border-t border-slate-200">
            <BankPartnersSection />
          </div>

          <div className="rounded-xl bg-[#E8F8F3] border border-[#00875F]/20 p-5 flex items-start gap-3">
            <ShieldCheck
              className="w-5 h-5 text-[#00875F] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-xs sm:text-sm text-[#002B36] leading-relaxed">
              Individual client experiences reflect their personal interaction
              and specific lender criteria at the time of application. Past
              experiences do not guarantee loan approval, timelines, or terms.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default ReviewsPage;
