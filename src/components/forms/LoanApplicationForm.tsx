import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardEdit,
  IndianRupee,
  MapPin,
  Phone,
  UserRound,
} from 'lucide-react';
import { businessConfig } from '@/config/business';
import { loanProducts } from '@/config/loanProducts';
import { useLoanEnquiry } from '@/hooks/useLoanEnquiry';
import type { AmountUnit, LoanEnquiryFormValues } from '@/types';
import { formatAmountWithUnit } from '@/utils/currencyFormatter';
import { loanEnquirySchema } from '@/utils/validation';
import {
  buildLoanEnquiryMessage,
  buildWhatsAppUrl,
  openWhatsAppChat,
} from '@/utils/whatsapp';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

interface LoanApplicationFormProps {
  defaultLoanType?: string;
  id?: string;
}

const AMOUNT_UNITS: AmountUnit[] = ['Thousand', 'Lakh', 'Crore'];

export const LoanApplicationForm: React.FC<LoanApplicationFormProps> = ({
  defaultLoanType = '',
  id = 'apply-loan',
}) => {
  const { prefill } = useLoanEnquiry();
  const [highlightPulse, setHighlightPulse] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LoanEnquiryFormValues>({
    resolver: zodResolver(loanEnquirySchema),
    defaultValues: {
      fullName: '',
      mobileNumber: '',
      loanType: defaultLoanType,
      amountRequired: '',
      amountUnit: 'Lakh',
      city: '',
      consent: false,
    },
  });

  useEffect(() => {
    if (defaultLoanType) {
      setValue('loanType', defaultLoanType, { shouldValidate: false });
    }
  }, [defaultLoanType, setValue]);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.loanType) {
      setValue('loanType', prefill.loanType, { shouldValidate: true });
    }
    if (prefill.amountRequired) {
      setValue('amountRequired', prefill.amountRequired, { shouldValidate: true });
    }
    if (prefill.amountUnit) {
      setValue('amountUnit', prefill.amountUnit, { shouldValidate: true });
    }
    setHighlightPulse(true);
    const timer = window.setTimeout(() => setHighlightPulse(false), 1600);
    return () => window.clearTimeout(timer);
  }, [prefill, setValue]);

  const watchedAmount = watch('amountRequired');
  const watchedUnit = watch('amountUnit');
  const parsedAmount = Number(watchedAmount);
  const showEquivalent =
    Number.isFinite(parsedAmount) && parsedAmount > 0 && parsedAmount <= 100000;

  const onSubmit = (values: LoanEnquiryFormValues) => {
    const message = buildLoanEnquiryMessage(values);
    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
    openWhatsAppChat(message);
  };

  const inputBaseClass = (hasError: boolean) =>
    `w-full rounded-lg border bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#101828] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
        : 'border-[#E2E8F0] focus:border-[#00875F] focus:ring-[#00875F]/20'
    }`;

  return (
    <div
      id={id}
      className={`rounded-2xl bg-white border transition-all duration-300 shadow-panel overflow-hidden flex flex-col h-full ${
        highlightPulse
          ? 'border-[#00CFC1] ring-4 ring-[#00CFC1]/25'
          : 'border-slate-200/90'
      }`}
    >
      {/* Header matching reference dark navy-teal header */}
      <div className="bg-gradient-to-r from-[#002B36] to-[#001E29] px-5 sm:px-6 py-4 flex items-center gap-3.5">
        <div className="h-11 w-11 rounded-xl bg-white/10 border border-[#00CFC1]/30 flex items-center justify-center text-[#00CFC1] shrink-0">
          <ClipboardEdit className="w-5 h-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-heading text-xl sm:text-[22px] font-bold text-white leading-tight">
            Apply For A Loan
          </h3>
          <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
            Tell us your requirement and get a quick response.
          </p>
        </div>
      </div>

      {/* Form Body */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4"
      >
        <div className="space-y-3.5">
          {/* Full Name */}
          <div>
            <label
              htmlFor={`${id}-fullName`}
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
                id={`${id}-fullName`}
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? `${id}-fullName-error` : undefined
                }
                className={inputBaseClass(Boolean(errors.fullName))}
                {...register('fullName')}
              />
            </div>
            {errors.fullName && (
              <p
                id={`${id}-fullName-error`}
                role="alert"
                className="mt-1 text-xs font-medium text-red-600"
              >
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label
              htmlFor={`${id}-mobileNumber`}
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
                id={`${id}-mobileNumber`}
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="Enter 10-digit mobile number"
                aria-invalid={Boolean(errors.mobileNumber)}
                aria-describedby={
                  errors.mobileNumber ? `${id}-mobileNumber-error` : undefined
                }
                className={inputBaseClass(Boolean(errors.mobileNumber))}
                {...register('mobileNumber')}
              />
            </div>
            {errors.mobileNumber && (
              <p
                id={`${id}-mobileNumber-error`}
                role="alert"
                className="mt-1 text-xs font-medium text-red-600"
              >
                {errors.mobileNumber.message}
              </p>
            )}
          </div>

          {/* Select Loan Type (includes all 10 quick loans + Other Loan Services) */}
          <div>
            <label
              htmlFor={`${id}-loanType`}
              className="block text-xs font-semibold text-[#002B36] mb-1.5"
            >
              Select Loan Type <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <BriefcaseBusiness
                className="w-4 h-4 text-[#00875F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id={`${id}-loanType`}
                aria-invalid={Boolean(errors.loanType)}
                aria-describedby={
                  errors.loanType ? `${id}-loanType-error` : undefined
                }
                className={`${inputBaseClass(Boolean(errors.loanType))} appearance-none pr-9 cursor-pointer`}
                {...register('loanType')}
              >
                <option value="">Choose your loan from the list</option>
                {loanProducts.map((loan) => (
                  <option key={loan.id} value={loan.name}>
                    {loan.name}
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
            {errors.loanType && (
              <p
                id={`${id}-loanType-error`}
                role="alert"
                className="mt-1 text-xs font-medium text-red-600"
              >
                {errors.loanType.message}
              </p>
            )}
          </div>

          {/* Amount Required + Unit (Thousand / Lakh / Crore) */}
          <div>
            <label
              htmlFor={`${id}-amountRequired`}
              className="block text-xs font-semibold text-[#002B36] mb-1.5"
            >
              Amount Required <span className="text-red-600">*</span>
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <IndianRupee
                  className="w-4 h-4 text-[#00875F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id={`${id}-amountRequired`}
                  type="number"
                  step="any"
                  min="0"
                  inputMode="decimal"
                  placeholder="e.g. 5,00,000"
                  aria-invalid={Boolean(errors.amountRequired)}
                  aria-describedby={
                    errors.amountRequired
                      ? `${id}-amountRequired-error`
                      : undefined
                  }
                  className={`${inputBaseClass(Boolean(errors.amountRequired))} tabular-nums`}
                  {...register('amountRequired')}
                />
              </div>
              <div className="w-32 shrink-0">
                <label htmlFor={`${id}-amountUnit`} className="sr-only">
                  Amount Unit
                </label>
                <select
                  id={`${id}-amountUnit`}
                  className="w-full h-full rounded-lg border border-[#E2E8F0] bg-[#F5F8FA] px-3 py-2.5 text-sm font-semibold text-[#002B36] focus:border-[#00875F] focus:outline-none focus:ring-2 focus:ring-[#00875F]/20 cursor-pointer"
                  {...register('amountUnit')}
                >
                  {AMOUNT_UNITS.map((unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {showEquivalent && (
              <p className="mt-1 text-[11.5px] font-medium text-[#00875F] tabular-nums">
                Estimated requirement: {formatAmountWithUnit(parsedAmount, watchedUnit)}
              </p>
            )}
            {errors.amountRequired && (
              <p
                id={`${id}-amountRequired-error`}
                role="alert"
                className="mt-1 text-xs font-medium text-red-600"
              >
                {errors.amountRequired.message}
              </p>
            )}
          </div>

          {/* City */}
          <div>
            <label
              htmlFor={`${id}-city`}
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
                id={`${id}-city`}
                type="text"
                autoComplete="address-level2"
                placeholder="Enter your city (e.g. Junagadh)"
                aria-invalid={Boolean(errors.city)}
                aria-describedby={errors.city ? `${id}-city-error` : undefined}
                className={inputBaseClass(Boolean(errors.city))}
                {...register('city')}
              />
            </div>
            {errors.city && (
              <p
                id={`${id}-city-error`}
                role="alert"
                className="mt-1 text-xs font-medium text-red-600"
              >
                {errors.city.message}
              </p>
            )}
          </div>

          {/* Consent Checkbox */}
          <div className="pt-1">
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={
                  errors.consent ? `${id}-consent-error` : undefined
                }
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#00875F] focus:ring-[#00875F] cursor-pointer shrink-0"
                {...register('consent')}
              />
              <span className="text-xs leading-relaxed text-[#475467]">
                I agree to share the information provided above with{' '}
                {businessConfig.name} for the purpose of responding to my loan
                enquiry. Read our{' '}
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
              <p
                id={`${id}-consent-error`}
                role="alert"
                className="mt-1 text-xs font-medium text-red-600"
              >
                {errors.consent.message}
              </p>
            )}
          </div>
        </div>

        {/* Submit & Helper */}
        <div className="pt-2 space-y-2.5">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#00875F] hover:bg-[#006E4D] active:scale-[0.99] text-white font-semibold text-sm sm:text-[15px] px-6 py-3.5 shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CFC1] focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>Send Requirement on WhatsApp</span>
          </button>

          {submittedUrl && (
            <div
              role="status"
              className="rounded-lg bg-[#E8F8F3] border border-[#00875F]/25 px-3.5 py-2.5 text-xs text-[#002B36] flex items-center justify-between gap-2"
            >
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#00875F] shrink-0" />
                WhatsApp enquiry prepared.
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

          {businessConfig.consultationClaim.verified && (
            <div className="pt-1 space-y-1.5">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11.5px] font-semibold text-[#002B36]">
                {businessConfig.consultationClaim.badges.map((badge) => (
                  <span key={badge} className="inline-flex items-center gap-1">
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-[#00875F] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
              <p className="text-center text-[11px] text-[#667085]">
                {businessConfig.consultationClaim.text}
              </p>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};
