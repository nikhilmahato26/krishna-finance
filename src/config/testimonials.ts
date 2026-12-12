import type { TestimonialItem } from '@/types';

/**
 * Customer testimonials configuration.
 * Set `verified: true` and `hasPermission: true` only after confirming authenticity
 * and obtaining explicit customer permission to publish.
 */
export const testimonialsConfig: TestimonialItem[] = [
  {
    id: 'rahul-patel',
    name: 'Rahul Patel',
    initials: 'RP',
    rating: 5,
    review:
      'Great experience with Krishna Finance. The team guided me throughout the loan process and helped me get the best option.',
    verified: false,
    hasPermission: false,
  },
];

export const getPublishedTestimonials = (): TestimonialItem[] =>
  testimonialsConfig.filter((item) => item.verified && item.hasPermission);
