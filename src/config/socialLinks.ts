import type { SocialLinkItem } from '@/types';

/**
 * Social media profiles shown in the reference footer.
 * Keep `enabled: false` until verified official profile URLs are supplied.
 */
export const socialLinksConfig: SocialLinkItem[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    url: '',
    enabled: false,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: '',
    enabled: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: '',
    enabled: false,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    url: '',
    enabled: false,
  },
];

export const getEnabledSocialLinks = (): SocialLinkItem[] =>
  socialLinksConfig.filter((item) => item.enabled && item.url.trim().length > 0);
