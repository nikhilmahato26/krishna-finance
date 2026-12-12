import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { SEO } from '@/components/common/SEO';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Page Not Found | Krishna Finance"
        description="The requested page could not be found on Krishna Finance."
      />
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F8FA]">
        <div className="max-w-xl mx-auto text-center space-y-5">
          <p className="font-heading text-6xl font-extrabold text-[#00875F]">
            404
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#002B36]">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#667085]">
            The page you are looking for may have moved or does not exist.
            Return to our homepage or browse available loan services.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-6 py-3 transition-colors"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Go to Homepage</span>
            </Link>
            <Link
              to="/loans"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-[#002B36] font-semibold text-sm px-5 py-3 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Explore Loan Services</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFoundPage;
