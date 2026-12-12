import type { SocialLinkItem } from '@/types';

/**
 * Footer social channels (WhatsApp is rendered alongside these in Footer.tsx).
 * Populate `facebook` and `threads` profile URLs once supplied.
 */
export const socialLinksConfig: SocialLinkItem[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/krishnafinance_net?gwpx=MXRoN3l0a3RocmN5OQ==',
    enabled: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: '',
    enabled: true,
  },
  {
    id: 'threads',
    label: 'Threads',
    url: '',
    enabled: true,
  },
];

export const getEnabledSocialLinks = (): SocialLinkItem[] =>
  socialLinksConfig.filter((item) => item.enabled);
