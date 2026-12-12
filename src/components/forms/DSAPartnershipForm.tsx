import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  UserRound,
} from 'lucide-react';
import { businessConfig } from '@/config/business';
import type { DSAPartnershipFormValues } from '@/types';
import { dsaPartnershipSchema } from '@/utils/validation';
import {
  buildDSAPartnershipFormMessage,
  buildWhatsAppUrl,
  openWhatsAppChat,
} from '@/utils/whatsapp';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

const EXPERIENCE_OPTIONS: DSAPartnershipFormValues['experience'][] = [
  'Fresher',
  'Less than 1 year',
  '1–3 years',
  '3–5 years',
  'More than 5 years',
];

export const DSAPartnershipForm: React.FC = () => {
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DSAPartnershipFormValues>({
    resolver: zodResolver(dsaPartnershipSchema),
    defaultValues: {
      fullName: '',
      mobileNumber: '',
      email: '',
      city: '',
      state: 'Gujarat',
      currentProfession: '',
      experience: '1–3 years',
      additionalInfo: '',
      consent: false,
    },
  });

  const onSubmit = (values: DSAPartnershipFormValues) => {
    const message = buildDSAPartnershipFormMessage(values);
    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
    openWhatsAppChat(message);
  };

  const inputClass = (hasError: boolean, withIcon = true) =>
    `w-full rounded-lg border bg-white ${
      withIcon ? 'pl-10' : 'pl-3.5'
    } pr-3.5 py-2.5 text-sm text-[#101828] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
        : 'border-[#E2E8F0] focus:border-[#00875F] focus:ring-[#00875F]/20'
    }`;

  return (
    <div
      id="dsa-enquiry-form"
      className="rounded-2xl bg-white border border-slate-200 shadow-panel overflow-hidden"
    >
      <div className="bg-gradient-to-r from-[#002B36] to-[#001E29] px-6 py-5">
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">
          DSA Partnership Enquiry Form
        </h2>
        <p className="text-sm text-slate-200 mt-1">
          Share your background to discuss Direct DSA Partnership opportunities with Krishna Finance.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Full Name */}
          <div>
            <label
              htmlFor="dsa-fullName"
              className="block text-xs font-semibold text-[#002B36] mb-1.5"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <UserRound
                className="w-4 h-4 text-[#00875F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="dsa-fullName"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                className={inputClass(Boolean(errors.fullName))}
                {...register('fullName')}
              />
            </div>
            {errors.fullName && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label
              htmlFor="dsa-mobileNumber"
              className="block text-xs font-semibold text-[#002B36] mb-1.5"
            >
              Mobile Number <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <Phone
                className="w-4 h-4 text-[#00875F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="dsa-mobileNumber"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="10-digit mobile number"
                className={inputClass(Boolean(errors.mobileNumber))}
                {...register('mobileNumber')}
              />
            </div>
            {errors.mobileNumber && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.mobileNumber.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="sm:col-span-2">
            <label
              htmlFor="dsa-email"
              className="block text-xs font-semibold text-[#002B36] mb-1.5"
            >
              Email Address <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <Mail
                className="w-4 h-4 text-[#00875F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="dsa-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass(Boolean(errors.email))}
                {...register('email')}
              />
            </div>
            {errors.email && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* City */}
          <div>
            <label
              htmlFor="dsa-city"
              className="block text-xs font-semibold text-[#002B36] mb-1.5"
            >
              City <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <MapPin
                className="w-4 h-4 text-[#00875F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="dsa-city"
                type="text"
                placeholder="e.g. Junagadh"
                className={inputClass(Boolean(errors.city))}
                {...register('city')}
              />
            </div>
            {errors.city && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.city.message}
              </p>
            )}
          </div>

          {/* State */}
          <div>
            <label
              htmlFor="dsa-state"
              className="block text-xs font-semibold text-[#002B36] mb-1.5"
            >
              State <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <MapPin
                className="w-4 h-4 text-[#00875F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="dsa-state"
                type="text"
                placeholder="e.g. Gujarat"
                className={inputClass(Boolean(errors.state))}
                {...register('state')}
              />
            </div>
            {errors.state && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.state.message}
              </p>
            )}
          </div>

          {/* Current Profession */}
          <div>
            <label
              htmlFor="dsa-profession"
              className="block text-xs font-semibold text-[#002B36] mb-1.5"
            >
              Current Profession <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <Briefcase
                className="w-4 h-4 text-[#00875F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="dsa-profession"
                type="text"
                placeholder="e.g. Tax Consultant, Realtor, Advisor"
                className={inputClass(Boolean(errors.currentProfession))}
                {...register('currentProfession')}
              />
            </div>
            {errors.currentProfession && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.currentProfession.message}
              </p>
            )}
          </div>

          {/* Experience */}
          <div>
            <label
              htmlFor="dsa-experience"
              className="block text-xs font-semibold text-[#002B36] mb-1.5"
            >
              Experience in Financial Services <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <Clock
                className="w-4 h-4 text-[#00875F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="dsa-experience"
                className={`${inputClass(Boolean(errors.experience))} appearance-none pr-8 cursor-pointer`}
                {...register('experience')}
              >
                {EXPERIENCE_OPTIONS.map((exp) => (
                  <option key={exp} value={exp}>
                    {exp}
                  </option>
                ))}
              </select>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs"
              >
                ▼
              </span>
            </div>
            {errors.experience && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.experience.message}
              </p>
            )}
          </div>
        </div>

        {/* Additional Information */}
        <div>
          <label
            htmlFor="dsa-additionalInfo"
            className="block text-xs font-semibold text-[#002B36] mb-1.5"
          >
            Additional Information (Optional)
          </label>
          <div className="relative">
            <MessageSquare
              className="w-4 h-4 text-[#00875F] absolute left-3.5 top-3 pointer-events-none"
              aria-hidden="true"
            />
            <textarea
              id="dsa-additionalInfo"
              rows={3}
              placeholder="Share any relevant background, client focus, or questions"
              className={inputClass(Boolean(errors.additionalInfo))}
              {...register('additionalInfo')}
            />
          </div>
          {errors.additionalInfo && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-600">
              {errors.additionalInfo.message}
            </p>
          )}
        </div>

        {/* Consent Checkbox */}
        <div>
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#00875F] focus:ring-[#00875F] cursor-pointer shrink-0"
              {...register('consent')}
            />
            <span className="text-xs leading-relaxed text-[#475467]">
              I agree to share these details with {businessConfig.name} to discuss
              Direct DSA Partnership opportunities. Submitting this enquiry does
              not automatically establish a partnership or complete onboarding.{' '}
              <Link
                to="/privacy-policy"
                className="font-semibold text-[#00875F] hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.consent && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-600">
              {errors.consent.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm sm:text-[15px] px-6 py-3.5 shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CFC1] focus-visible:ring-offset-2"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
          <span>Apply for DSA Partnership</span>
        </button>

        {submittedUrl && (
          <div
            role="status"
            className="rounded-lg bg-[#E8F8F3] border border-[#00875F]/25 px-4 py-3 text-xs text-[#002B36] flex items-center justify-between gap-2"
          >
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-4 h-4 text-[#00875F] shrink-0" />
              DSA enquiry ready to send on WhatsApp.
            </span>
            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#00875F] hover:underline whitespace-nowrap"
            >
              Open WhatsApp →
            </a>
          </div>
        )}
      </form>
    </div>
  );
};
