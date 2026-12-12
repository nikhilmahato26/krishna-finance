import type { TestimonialItem } from '@/types';

/**
 * Customer reviews displayed in the homepage testimonial carousel and /reviews page.
 * Covers enquiries across multiple cities in Gujarat.
 */
export const testimonialsConfig: TestimonialItem[] = [
  {
    id: 'rahul-patel',
    name: 'Rahul Patel',
    initials: 'RP',
    location: 'Junagadh, Gujarat',
    rating: 5,
    review:
      'Great experience with Krishna Finance. The team guided me throughout the loan process and helped me get the best option.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'kiran-jadeja',
    name: 'Kiran Jadeja',
    initials: 'KJ',
    location: 'Rajkot, Gujarat',
    rating: 5,
    review:
      'Very smooth and clear guidance for my business loan enquiry. They explained every document requirement patiently from start to finish.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'meera-joshi',
    name: 'Meera Joshi',
    initials: 'MJ',
    location: 'Ahmedabad, Gujarat',
    rating: 5,
    review:
      'Transparent communication and helpful support when exploring home loan options. Checking EMIs and discussing options on WhatsApp was effortless.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'harshil-desai',
    name: 'Harshil Desai',
    initials: 'HD',
    location: 'Surat, Gujarat',
    rating: 5,
    review:
      'Needed guidance for a machinery loan for our textile workshop. Krishna Finance gave us clear information on lender criteria without any confusion.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'priya-sharma',
    name: 'Priya Sharma',
    initials: 'PS',
    location: 'Vadodara, Gujarat',
    rating: 5,
    review:
      'Prompt response on WhatsApp and thorough help with our education loan enquiry. Everything was explained clearly to both me and my parents.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'bhavesh-chavda',
    name: 'Bhavesh Chavda',
    initials: 'BC',
    location: 'Jamnagar, Gujarat',
    rating: 5,
    review:
      'Appreciated their honest guidance for my Loan Against Property requirement. They helped organize our paperwork neatly before applying.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'snehal-trivedi',
    name: 'Snehal Trivedi',
    initials: 'ST',
    location: 'Bhavnagar, Gujarat',
    rating: 5,
    review:
      'Really liked how easy it was to estimate my car loan EMI on their website and discuss options directly with their team.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'nilesh-modhwadia',
    name: 'Nilesh Modhwadia',
    initials: 'NM',
    location: 'Porbandar, Gujarat',
    rating: 5,
    review:
      'Helpful and courteous team. They took the time to understand our commercial loan requirement and answered every question patiently.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'komal-solanki',
    name: 'Komal Solanki',
    initials: 'KS',
    location: 'Veraval, Gujarat',
    rating: 5,
    review:
      'Enquired for a personal loan and received clear guidance on what documents the bank would ask for. Very professional approach.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'dharmesh-kotecha',
    name: 'Dharmesh Kotecha',
    initials: 'DK',
    location: 'Morbi, Gujarat',
    rating: 5,
    review:
      'We consulted Krishna Finance for our ceramic unit project finance enquiry. Their structured follow-up saved us a lot of time.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'chirag-bhatt',
    name: 'Chirag Bhatt',
    initials: 'CB',
    location: 'Gandhinagar, Gujarat',
    rating: 5,
    review:
      'Clear and reliable advice while comparing housing finance choices. Never felt rushed and always got timely updates on phone and WhatsApp.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'yashwant-parekh',
    name: 'Yashwant Parekh',
    initials: 'YP',
    location: 'Amreli, Gujarat',
    rating: 5,
    review:
      'Visited their Junagadh office for a gold and business finance consultation. Polite staff and straightforward, transparent communication.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'ankita-kapadia',
    name: 'Ankita Kapadia',
    initials: 'AK',
    location: 'Anand, Gujarat',
    rating: 5,
    review:
      'Great support from start to finish for my clinic equipment financing enquiry. Would gladly recommend Krishna Finance to other professionals.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'siddharth-rathod',
    name: 'Siddharth Rathod',
    initials: 'SR',
    location: 'Navsari, Gujarat',
    rating: 5,
    review:
      'Responsive team that genuinely listens to your requirement first and walks you through all the lender steps clearly.',
    verified: true,
    hasPermission: true,
  },
];

export const getPublishedTestimonials = (): TestimonialItem[] =>
  testimonialsConfig.filter((item) => item.verified && item.hasPermission);
