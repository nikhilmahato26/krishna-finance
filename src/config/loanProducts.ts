import type { LoanProduct } from '@/types';

export const loanProducts: LoanProduct[] = [
  {
    id: 'personal-loan',
    slug: 'personal-loan',
    name: 'Personal Loan',
    shortName: 'Personal Loan',
    iconName: 'UserRound',
    showInQuickNav: true,
    shortDescription:
      'Explore financing options for personal expenses and individual financial requirements.',
    heroTagline:
      'Explore unsecured personal financing options tailored to your individual requirements with clear guidance.',
    overview:
      'A personal loan allows salaried individuals, self-employed professionals, and business owners to address planned or unexpected personal financial needs without pledging collateral. Krishna Finance helps you review suitable lender options and prepare your enquiry transparently.',
    commonPurposes: [
      'Family celebrations, weddings, and milestone events',
      'Medical or healthcare emergencies',
      'Home renovation, furnishing, or repairs',
      'Travel or personal milestone expenses',
      'Consolidating multiple personal obligations',
    ],
    eligibilityConsiderations: [
      'Applicant age and residential stability (criteria vary by lender)',
      'Employment status (salaried or self-employed) and income continuity',
      'Existing financial obligations and repayment capacity',
      'Credit history and assessment policies of the respective lender',
    ],
    documentationExamples: [
      'Identity proof and current address proof (KYC documents as required by lender)',
      'Recent passport-size photographs',
      'Income proof such as salary slips, Form 16, or income tax returns (ITR)',
      'Recent bank account statements reflecting salary or business credits',
    ],
    faqs: [
      {
        question: 'Do I need collateral for a personal loan?',
        answer:
          'Personal loans are typically offered as unsecured financing, though final terms, security requirements, and eligibility depend on the respective lender.',
      },
      {
        question: 'Can both salaried and self-employed applicants enquire?',
        answer:
          'Yes, both salaried employees and self-employed individuals may enquire. Applicable lender options vary based on applicant profile and documentation.',
      },
      {
        question: 'Are interest rates and tenure fixed across all banks?',
        answer:
          'No. Interest rates, processing fees, loan amounts, and repayment tenures are decided by each lending institution based on its assessment.',
      },
    ],
    relatedSlugs: ['home-loan', 'gold-loan', 'car-loan'],
    seoTitle: 'Personal Loan Services in Junagadh, Gujarat | Krishna Finance',
    seoDescription:
      'Explore personal loan options in Junagadh, Gujarat with Krishna Finance. Calculate illustrative EMI and send your personal loan enquiry via WhatsApp.',
    seoKeywords: ['Personal loan Junagadh', 'Personal finance Gujarat', 'Krishna Finance personal loan'],
  },
  {
    id: 'home-loan',
    slug: 'home-loan',
    name: 'Home Loan',
    shortName: 'Home Loan',
    iconName: 'House',
    showInQuickNav: true,
    shortDescription:
      'Explore financing options for purchasing, constructing or improving your home.',
    heroTagline:
      'Explore housing finance options for buying a ready home, constructing on your plot, or renovating your residence.',
    overview:
      'Purchasing or building a home is a major financial milestone. Krishna Finance helps families and individuals explore housing finance options across suitable banks and housing finance institutions, guiding you on general eligibility considerations and enquiry steps.',
    commonPurposes: [
      'Purchase of a new residential flat, bungalow, or resale property',
      'Construction of a residential house on an owned plot',
      'Home extension, renovation, or structural improvement',
      'Balance transfer enquiries on an existing housing loan (subject to lender terms)',
    ],
    eligibilityConsiderations: [
      'Applicant and co-applicant age, occupation, and income profile',
      'Property legal title, valuation, and technical approval by the lender',
      'Existing debt obligations and repayment track record',
      'Credit assessment criteria set by the respective bank or housing finance company',
    ],
    documentationExamples: [
      'Identity and address proof for all applicants and co-applicants',
      'Income documents (salary slips / ITR / audited financials depending on profile)',
      'Bank statements for the period specified by the lender',
      'Property title deeds, sale agreement, approved plan, and allotment/NOC letters',
    ],
    faqs: [
      {
        question: 'Can I apply jointly with a family member?',
        answer:
          'Many lenders permit co-applicants such as a spouse or close family member, subject to their co-applicant eligibility rules.',
      },
      {
        question: 'Does Krishna Finance verify property legal documents directly?',
        answer:
          'Legal and technical valuation of the property is conducted by the respective bank or housing finance lender as part of its sanction process.',
      },
      {
        question: 'Can I estimate my monthly housing loan payment before applying?',
        answer:
          'Yes, you can use our interactive EMI calculator to review illustrative monthly payments across different loan amounts and tenures.',
      },
    ],
    relatedSlugs: ['loan-against-property', 'personal-loan', 'commercial-loan'],
    seoTitle: 'Home Loan Services in Junagadh, Gujarat | Krishna Finance',
    seoDescription:
      'Explore home loan enquiry options in Junagadh, Gujarat with Krishna Finance. Plan your housing loan EMI and connect with our team today.',
    seoKeywords: ['Home loan Junagadh', 'Housing finance Gujarat', 'Krishna Finance home loan'],
  },
  {
    id: 'business-loan',
    slug: 'business-loan',
    name: 'Business Loan',
    shortName: 'Business Loan',
    iconName: 'BriefcaseBusiness',
    showInQuickNav: true,
    shortDescription:
      'Discover financing options for business requirements, working capital and business expansion.',
    heroTagline:
      'Discuss business financing options to support working capital, inventory, operations, and expansion.',
    overview:
      'Growing enterprises, traders, manufacturers, and service providers need timely capital aligned with cash flows. Krishna Finance assists business owners in Junagadh and across Gujarat in exploring suitable business loan options according to their enterprise profile.',
    commonPurposes: [
      'Managing day-to-day working capital and seasonal inventory',
      'Expanding business premises, branches, or distribution reach',
      'Upgrading business infrastructure, technology, or office equipment',
      'Bridging short-to-medium term operational cash flow cycles',
    ],
    eligibilityConsiderations: [
      'Business vintage, registration type, and continuity of operations',
      'Annual turnover, profitability, and cash flow reflected in bank statements',
      'Proprietor, partner, or director financial and credit profile',
      'Lender-specific sector and credit underwriting policies',
    ],
    documentationExamples: [
      'KYC documents of the business entity and key promoters',
      'Business registration proof (GST registration, Udyam certificate, shop act, or deed)',
      'Income Tax Returns (ITR) and financial statements as required by the lender',
      'Current/OD/CC business bank account statements',
    ],
    faqs: [
      {
        question: 'What types of businesses can enquire for a business loan?',
        answer:
          'Proprietorships, partnerships, LLPs, private limited companies, traders, and service enterprises can enquire. Available options depend on lender criteria.',
      },
      {
        question: 'Is collateral always required for a business loan?',
        answer:
          'Both unsecured business loans and collateral-backed business financing options exist across lenders, depending on requirement and eligibility.',
      },
      {
        question: 'How do I start a business loan enquiry?',
        answer:
          'Share your estimated loan requirement and city through our enquiry form or WhatsApp, and our team will connect with you to discuss available options.',
      },
    ],
    relatedSlugs: ['machinery-loan', 'commercial-loan', 'project-finance'],
    seoTitle: 'Business Loan Services in Junagadh, Gujarat | Krishna Finance',
    seoDescription:
      'Explore business loan options for working capital and expansion in Junagadh, Gujarat with Krishna Finance.',
    seoKeywords: ['Business loan Junagadh', 'Working capital loan Gujarat', 'MSME loan Junagadh'],
  },
  {
    id: 'loan-against-property',
    slug: 'loan-against-property',
    name: 'Loan Against Property (LAP)',
    shortName: 'Loan Against Property (LAP)',
    iconName: 'Building2',
    showInQuickNav: true,
    shortDescription:
      'Explore secured financing options against eligible residential or commercial property.',
    heroTagline:
      'Unlock the value of owned residential, commercial, or industrial property for major personal or business goals.',
    overview:
      'Loan Against Property (LAP) is a secured financing facility offered by banks and NBFCs against mortgaged residential or commercial real estate. Krishna Finance helps property owners explore LAP structures suitable for business growth or substantial personal requirements.',
    commonPurposes: [
      'Long-term business expansion or working capital reinforcement',
      'Purchasing commercial assets or consolidating higher-cost business obligations',
      'Major family, medical, or educational funding requirements',
      'Renovating or upgrading existing business or personal real estate',
    ],
    eligibilityConsiderations: [
      'Market value, clear legal title, and location of the property offered as security',
      'Applicant income stability (salaried or self-employed / business financials)',
      'Loan-to-value (LTV) norms and property acceptance policies of the lender',
      'Repayment capacity and overall credit assessment',
    ],
    documentationExamples: [
      'Identity and address proof of property owners and applicants',
      'Complete chain of property ownership documents and municipal approvals',
      'Income tax returns, financial statements, or salary documentation',
      'Bank statements as specified by the lending institution',
    ],
    faqs: [
      {
        question: 'Can I continue using my property while taking a Loan Against Property?',
        answer:
          'Generally, property owners continue to occupy or rent out self-owned residential or commercial premises, subject to the mortgage terms of the respective lender.',
      },
      {
        question: 'What kinds of properties are considered for LAP?',
        answer:
          'Lenders typically consider eligible self-owned residential, commercial, or specific industrial properties with clear marketable titles, subject to technical and legal valuation.',
      },
    ],
    relatedSlugs: ['home-loan', 'commercial-loan', 'business-loan'],
    seoTitle: 'Loan Against Property (LAP) in Junagadh | Krishna Finance',
    seoDescription:
      'Explore secured Loan Against Property (LAP) options against residential or commercial property in Junagadh, Gujarat with Krishna Finance.',
    seoKeywords: ['Loan against property Junagadh', 'LAP Gujarat', 'Mortgage loan Junagadh'],
  },
  {
    id: 'car-loan',
    slug: 'car-loan',
    name: 'Car Loan',
    shortName: 'Car Loan',
    iconName: 'CarFront',
    showInQuickNav: true,
    shortDescription:
      'Explore vehicle financing options for your car purchase.',
    heroTagline:
      'Explore new or pre-owned vehicle financing options designed to fit your monthly budget.',
    overview:
      'Whether you are planning to purchase a family vehicle or a car for professional use, Krishna Finance helps you review available car loan options and compare repayment plans using our EMI calculator before proceeding.',
    commonPurposes: [
      'Purchasing a new hatchback, sedan, SUV, or electric passenger car',
      'Exploring pre-owned / used car financing options (subject to lender policies)',
      'Upgrading a family or executive business vehicle',
    ],
    eligibilityConsiderations: [
      'Applicant age, residence, and employment or business stability',
      'Vehicle category, dealer proforma invoice, or valuation (for pre-owned cars)',
      'Income sufficiency and credit history reviewed by the lender',
    ],
    documentationExamples: [
      'KYC identity and residence proof',
      'Salary slips / Form 16 or latest ITR and business proof',
      'Recent bank account statements',
      'Vehicle quotation / proforma invoice (or RC & valuation details for used vehicles)',
    ],
    faqs: [
      {
        question: 'Can I enquire about financing for both new and pre-owned cars?',
        answer:
          'Yes, you can enquire about both new and eligible used car financing options. Specific vehicle age and valuation policies depend on the lender.',
      },
      {
        question: 'How much down payment is required for a car loan?',
        answer:
          'Loan-to-value (LTV) coverage and margin requirements vary by bank or NBFC, vehicle category, and applicant profile.',
      },
    ],
    relatedSlugs: ['personal-loan', 'commercial-loan', 'gold-loan'],
    seoTitle: 'Car Loan Services in Junagadh, Gujarat | Krishna Finance',
    seoDescription:
      'Explore new and pre-owned car loan financing options in Junagadh, Gujarat with Krishna Finance.',
    seoKeywords: ['Car loan Junagadh', 'Auto loan Gujarat', 'Vehicle finance Junagadh'],
  },
  {
    id: 'education-loan',
    slug: 'education-loan',
    name: 'Education Loan',
    shortName: 'Education Loan',
    iconName: 'GraduationCap',
    showInQuickNav: true,
    shortDescription:
      'Explore financing options to support higher education and academic requirements.',
    heroTagline:
      'Support higher education aspirations in India or abroad with guided student loan enquiries.',
    overview:
      'Higher education can require structured financial planning for tuition, accommodation, and academic resources. Krishna Finance assists students and parents in exploring suitable education loan options offered by participating lenders.',
    commonPurposes: [
      'Undergraduate, postgraduate, and professional degree programs in India',
      'Overseas university admissions and study-abroad expenses',
      'Tuition fees, examination charges, study materials, and living costs (as covered by lender)',
    ],
    eligibilityConsiderations: [
      'Admission confirmation or academic credentials for recognized institutions/courses',
      'Co-applicant (parent/guardian) financial and credit profile',
      'Collateral or security criteria where applicable under lender guidelines',
    ],
    documentationExamples: [
      'Student and co-applicant KYC identity and address proof',
      'Academic mark sheets, entrance test scores, and admission/fee structure letter',
      'Co-applicant income proof and bank statements',
      'Collateral documents if applying under a secured education loan scheme',
    ],
    faqs: [
      {
        question: 'Does an education loan cover studies outside India?',
        answer:
          'Many banks and financial institutions provide education loan schemes for both domestic and international institutions, subject to course and university eligibility.',
      },
      {
        question: 'Is a parent or guardian required as a co-applicant?',
        answer:
          'Most education loan programs require a parent, guardian, or earning relative as a co-applicant. Exact conditions vary by lender.',
      },
    ],
    relatedSlugs: ['personal-loan', 'loan-against-property', 'gold-loan'],
    seoTitle: 'Education Loan Services in Junagadh, Gujarat | Krishna Finance',
    seoDescription:
      'Explore education loan options for higher studies in India and abroad with Krishna Finance in Junagadh, Gujarat.',
    seoKeywords: ['Education loan Junagadh', 'Student loan Gujarat', 'Study abroad loan Junagadh'],
  },
  {
    id: 'commercial-loan',
    slug: 'commercial-loan',
    name: 'Commercial Loan',
    shortName: 'Commercial Loan',
    iconName: 'Store',
    showInQuickNav: true,
    shortDescription:
      'Explore financing options for commercial and professional requirements.',
    heroTagline:
      'Structured financing enquiries for commercial properties, shops, offices, and commercial fleet needs.',
    overview:
      'Businesses, professionals, and commercial operators often require dedicated capital for commercial premises, offices, clinics, shops, or commercial assets. Krishna Finance helps you navigate commercial financing avenues matched to your business requirement.',
    commonPurposes: [
      'Purchasing a commercial office, showroom, shop, or godown',
      'Commercial vehicle or transport asset acquisition (subject to lender programs)',
      'Expanding professional practices, clinics, or commercial establishments',
    ],
    eligibilityConsiderations: [
      'Business or professional operational track record and financial statements',
      'Valuation and legal status of the commercial property or asset',
      'Cash flow coverage and lender-specific commercial underwriting rules',
    ],
    documentationExamples: [
      'Applicant and entity KYC documents plus business registration proof',
      'ITR, balance sheet, and profit & loss statements',
      'Business bank statements',
      'Commercial property agreement/title papers or asset quotation',
    ],
    faqs: [
      {
        question: 'What is covered under Commercial Loan enquiries?',
        answer:
          'Commercial loan enquiries can cover commercial property purchase, commercial space expansion, and commercial asset financing depending on your requirement.',
      },
      {
        question: 'Are terms different from residential home loans?',
        answer:
          'Yes. Commercial loans follow commercial underwriting, LTV, and tenure norms set by the respective bank or NBFC.',
      },
    ],
    relatedSlugs: ['business-loan', 'loan-against-property', 'project-finance'],
    seoTitle: 'Commercial Loan Services in Junagadh, Gujarat | Krishna Finance',
    seoDescription:
      'Explore commercial property and commercial financing options in Junagadh, Gujarat with Krishna Finance.',
    seoKeywords: ['Commercial loan Junagadh', 'Commercial property loan Gujarat', 'Shop loan Junagadh'],
  },
  {
    id: 'gold-loan',
    slug: 'gold-loan',
    name: 'Gold Loan',
    shortName: 'Gold Loan',
    iconName: 'Gem',
    showInQuickNav: true,
    shortDescription:
      'Explore secured financing options against eligible gold assets.',
    heroTagline:
      'Explore secured financing options against gold jewellery and ornaments for immediate personal or business needs.',
    overview:
      'Gold loans enable individuals and business owners to unlock short-to-medium term funds against eligible household gold jewellery held as security, while retaining ownership of their ornaments upon full repayment.',
    commonPurposes: [
      'Bridging temporary business cash flow or agricultural requirements',
      'Addressing urgent personal, medical, or family commitments',
      'Short-term liquidity without liquidating long-term assets',
    ],
    eligibilityConsiderations: [
      'Purity, net weight, and physical valuation of pledged gold jewellery by the lender',
      'Applicant identity verification and minimum age norms',
      'Regulatory loan-to-value (LTV) limits applicable at the lender',
    ],
    documentationExamples: [
      'Valid government-issued photo identity proof (KYC)',
      'Current address proof as required by the lender',
      'Passport-size photographs and completed lender application',
    ],
    faqs: [
      {
        question: 'How is the loan amount against gold determined?',
        answer:
          'Lenders assess the purity and net gold weight of the pledged ornaments and apply prevailing valuation and regulatory LTV norms.',
      },
      {
        question: 'Who holds custody of the gold jewellery?',
        answer:
          'The respective lending bank or NBFC securely vaults and insures the pledged ornaments according to its custody policy until closure.',
      },
    ],
    relatedSlugs: ['personal-loan', 'business-loan', 'loan-against-property'],
    seoTitle: 'Gold Loan Services in Junagadh, Gujarat | Krishna Finance',
    seoDescription:
      'Explore secured gold loan enquiry options in Junagadh, Gujarat with Krishna Finance.',
    seoKeywords: ['Gold loan Junagadh', 'Secured gold finance Gujarat', 'Krishna Finance gold loan'],
  },
  {
    id: 'machinery-loan',
    slug: 'machinery-loan',
    name: 'Machinery Loan',
    shortName: 'Machinery Loan',
    iconName: 'Construction',
    showInQuickNav: true,
    shortDescription:
      'Explore financing options for machinery and business equipment requirements.',
    heroTagline:
      'Upgrade production capacity with financing options for industrial machinery, medical equipment, and construction tools.',
    overview:
      'Modernizing plant machinery or acquiring specialized commercial equipment helps enterprises boost productivity without straining liquid reserves. Krishna Finance supports MSMEs, factories, clinics, and contractors in exploring tailored machinery finance enquiries.',
    commonPurposes: [
      'Purchasing CNC machines, industrial packaging units, or manufacturing equipment',
      'Financing medical, diagnostic, or dental clinic equipment',
      'Acquiring construction, earthmoving, or agro-processing machinery',
    ],
    eligibilityConsiderations: [
      'Business vintage, operational stability, and financial statements',
      'Machinery specification, supplier quotation, and asset lifecycle',
      'Cash flow projection and lender equipment-financing norms',
    ],
    documentationExamples: [
      'Entity KYC, GST/Udyam registration, and promoter identity documents',
      'ITR, audited financials, and business bank statements',
      'Proforma invoice / quotation from an authorized machinery supplier',
    ],
    faqs: [
      {
        question: 'Can MSMEs and small manufacturers enquire for machinery loans?',
        answer:
          'Yes, MSMEs, workshops, medical practitioners, and commercial contractors can enquire about machinery and equipment loan options.',
      },
      {
        question: 'Is additional collateral always needed for machinery financing?',
        answer:
          'In many equipment loan structures, the machinery itself serves as primary security, though margin or additional collateral requirements depend on lender policy and loan size.',
      },
    ],
    relatedSlugs: ['business-loan', 'project-finance', 'commercial-loan'],
    seoTitle: 'Machinery Loan Services in Junagadh, Gujarat | Krishna Finance',
    seoDescription:
      'Explore machinery and industrial equipment loan options in Junagadh, Gujarat with Krishna Finance.',
    seoKeywords: ['Machinery loan Junagadh', 'Equipment finance Gujarat', 'MSME machinery loan'],
  },
  {
    id: 'project-finance',
    slug: 'project-finance',
    name: 'Project Finance',
    shortName: 'Project Finance',
    iconName: 'Layers3',
    showInQuickNav: true,
    shortDescription:
      'Discuss financing requirements for business and commercial projects.',
    heroTagline:
      'Discuss structured capital requirements for greenfield units, infrastructure expansion, and commercial projects.',
    overview:
      'Large-scale commercial ventures, industrial setups, and capital-intensive expansions call for careful financial structuring. Krishna Finance helps project sponsors discuss their capital requirement and review potential institutional financing avenues.',
    commonPurposes: [
      'Setting up new manufacturing units, cold storages, or warehouses',
      'Commercial real estate or hospitality infrastructure projects',
      'Substantial capacity expansion or plant modernization',
    ],
    eligibilityConsiderations: [
      'Detailed project report (DPR), technical feasibility, and financial viability',
      'Promoter equity contribution, net worth, and industry experience',
      'Projected cash flows, debt service coverage, and institutional underwriting',
    ],
    documentationExamples: [
      'Detailed Project Report (DPR) with cost estimates and financial projections',
      'Company incorporation, MOA/AOA or partnership deed, and promoter KYC',
      'Historical audited financials and group bank statements',
      'Land/site approvals, clearances, and machinery quotations',
    ],
    faqs: [
      {
        question: 'At what stage of a project should I enquire about Project Finance?',
        answer:
          'Discussing your project early—once land, cost estimates, and preliminary project reports are taking shape—helps clarify lender documentation and structuring needs.',
      },
      {
        question: 'Does Krishna Finance underwrite or sanction project loans directly?',
        answer:
          'No. Krishna Finance facilitates project finance enquiries and helps connect requirements with participating banks and financial institutions, who conduct formal due diligence and sanctioning.',
      },
    ],
    relatedSlugs: ['machinery-loan', 'commercial-loan', 'business-loan'],
    seoTitle: 'Project Finance Consultation in Junagadh, Gujarat | Krishna Finance',
    seoDescription:
      'Discuss business and commercial project finance requirements in Junagadh, Gujarat with Krishna Finance.',
    seoKeywords: ['Project finance Junagadh', 'Industrial project loan Gujarat', 'Commercial project finance'],
  },
  {
    id: 'other-loan-services',
    slug: 'other-loan-services',
    name: 'Other Loan Services',
    shortName: 'Other Loan Services',
    iconName: 'CircleDollarSign',
    showInQuickNav: false,
    shortDescription:
      'Contact Krishna Finance to discuss additional financing requirements.',
    heroTagline:
      'Have a specialized financing requirement? Share your details with Krishna Finance for personalized guidance.',
    overview:
      'Financial requirements do not always fit into a single standard category. Whether you are exploring balance transfer options, overdraft/cash credit facilities, agricultural-allied equipment needs, or specialized financial enquiries, our Junagadh team is ready to discuss your requirement.',
    commonPurposes: [
      'Balance transfer or top-up enquiries on existing loans',
      'Cash Credit (CC) and Overdraft (OD) working capital facilities',
      'Specialized professional or sector-specific financing enquiries',
    ],
    eligibilityConsiderations: [
      'Applicant profile, financial documentation, and purpose of financing',
      'Existing credit track record and security availability if applicable',
      'Policies of participating lending institutions',
    ],
    documentationExamples: [
      'Basic KYC identity and address documents',
      'Relevant income or business financials',
      'Existing loan track record or sanction letters (for balance transfer enquiries)',
    ],
    faqs: [
      {
        question: 'How do I discuss a loan requirement not listed in the main categories?',
        answer:
          'Select "Other Loan Services" in our enquiry form or message us directly on WhatsApp with a brief description of your requirement.',
      },
    ],
    relatedSlugs: ['business-loan', 'personal-loan', 'loan-against-property'],
    seoTitle: 'Other Loan & Financial Services in Junagadh | Krishna Finance',
    seoDescription:
      'Discuss specialized loan and financial requirements in Junagadh, Gujarat with Krishna Finance.',
    seoKeywords: ['Financial services Junagadh', 'Loan consultant Gujarat', 'Krishna Finance'],
  },
];

export const quickNavLoans = loanProducts.filter((loan) => loan.showInQuickNav);

export const getLoanBySlug = (slug: string): LoanProduct | undefined =>
  loanProducts.find((loan) => loan.slug === slug);
