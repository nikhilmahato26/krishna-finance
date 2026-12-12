import type { TestimonialItem } from '@/types';

/**
 * Customer testimonials displayed in the What Our Customers Say carousel
 * and on the /reviews page. Replace or add entries here as new verified
 * client reviews are approved for publication.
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
    location: 'Junagadh, Gujarat',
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
    location: 'Junagadh, Gujarat',
    rating: 5,
    review:
      'Transparent communication and helpful support when exploring home loan options. Checking EMIs and discussing options on WhatsApp was effortless.',
    verified: true,
    hasPermission: true,
  },
];

export const getPublishedTestimonials = (): TestimonialItem[] =>
  testimonialsConfig.filter((item) => item.verified && item.hasPermission);
