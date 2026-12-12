import React from 'react';
import { ShieldCheck, Star } from 'lucide-react';
import { getPublishedTestimonials } from '@/config/testimonials';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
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
        description="Read customer experiences and reviews for Krishna Finance's loan facilitation services in Junagadh, Gujarat."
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

      <section className="py-12 sm:py-16 bg-[#F5F8FA]/60 border-b border-slate-200/70">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <TestimonialsSection heading="Featured Client Reviews" />
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-[#002B36] text-center mb-8">
              All Client Feedback
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl bg-white border border-slate-200 shadow-card p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-4">
                      <div
                        aria-hidden="true"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#002B36] to-[#00875F] text-white font-heading font-bold"
                      >
                        {item.initials}
                      </div>
                      <div>
                        <h3 className="font-heading text-base font-bold text-[#002B36]">
                          {item.name}
                        </h3>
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
                        {item.location && (
                          <p className="text-[11.5px] font-medium text-[#667085] mt-0.5">
                            {item.location}
                          </p>
                        )}
                      </div>
                    </div>
                    <blockquote className="text-sm leading-relaxed text-[#475467]">
                      “{item.review}”
                    </blockquote>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-slate-200">
            <BankPartnersSection />
          </div>

          <div className="rounded-2xl bg-[#002B36] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-xl font-bold">
                Worked with Krishna Finance recently?
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Share your feedback directly with our Junagadh team on WhatsApp.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-6 py-3 shrink-0 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Share Your Feedback</span>
            </a>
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
