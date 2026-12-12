import type { SocialLinkItem } from '@/types';

export const socialLinksConfig: SocialLinkItem[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    url: '',
    enabled: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: '',
    enabled: true,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    url: '',
    enabled: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: '',
    enabled: true,
  },
];

export const getEnabledSocialLinks = (): SocialLinkItem[] =>
  socialLinksConfig.filter((item) => item.enabled);
