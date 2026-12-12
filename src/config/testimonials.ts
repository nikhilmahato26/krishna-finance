import type { TestimonialItem } from '@/types';

export const testimonialsConfig: TestimonialItem[] = [
  {
    id: 'rahul-patel',
    name: 'Rahul Patel',
    initials: 'RP',
    rating: 5,
    review:
      'Great experience with Krishna Finance. The team guided me throughout the loan process and helped me get the best option.',
    verified: true,
    hasPermission: true,
  },
];

export const getPublishedTestimonials = (): TestimonialItem[] =>
  testimonialsConfig.filter((item) => item.verified && item.hasPermission);
