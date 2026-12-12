export const businessConfig = {
  name: 'Krishna Finance',
  brandTagline: 'ALL-IN-ONE FINANCIAL SERVICES',
  marketingTagline: 'YOUR TRUSTED FINANCIAL PARTNER',
  businessType: 'Loan and Financial Services',
  description:
    'Krishna Finance provides complete loan and financial services under one roof, helping customers explore suitable financing options for their personal, professional and business requirements.',
  phoneDisplay: '+91 99259 92507',
  phoneHref: 'tel:+919925992507',
  whatsappNumber: '919925992507',
  email: 'krishnafinance9925@gmail.com',
  emailHref: 'mailto:krishnafinance9925@gmail.com',
  address: {
    line1: '118, First Floor,',
    line2: 'Star Platinum Complex,',
    line3: 'Near Madhuram Gate,',
    cityPostal: 'Junagadh – 362001,',
    stateCountry: 'Gujarat, India.',
    fullAddress:
      '118, First Floor, Star Platinum Complex, Near Madhuram Gate, Junagadh – 362001, Gujarat, India.',
    shortAddress:
      '118, First Floor, Star Platinum Complex, Near Madhuram Gate, Junagadh - 362001',
    city: 'Junagadh',
    region: 'Gujarat',
    postalCode: '362001',
    country: 'IN',
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=118+First+Floor+Star+Platinum+Complex+Near+Madhuram+Gate+Junagadh+362001+Gujarat+India',
  /**
   * Populate with the verified canonical domain (e.g., "https://www.krishnafinance.in")
   * once deployed. Canonical links and og:url remain omitted until configured.
   */
  siteUrl: '',
  /**
   * Claim shown in the reference UI below the enquiry button.
   * Set `verified: true` only after Krishna Finance formally confirms this claim.
   */
  consultationClaim: {
    text: 'No documents needed now • No charges for consultation',
    verified: false,
  },
  financialDisclaimer:
    'Krishna Finance provides loan-related enquiry and financial service facilitation. Loan approval, interest rates, processing fees, eligibility, documentation requirements and disbursement are subject to the policies and assessment of the respective lender. Submission of an enquiry does not guarantee loan approval. EMI calculations are illustrative and should not be considered a final loan offer.',
} as const;
