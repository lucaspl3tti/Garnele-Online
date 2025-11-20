import type { SharingSocialNetwork } from '@/interfaces/pages/general.interface'; // eslint-disable-line max-len

export const sharingNetworks: SharingSocialNetwork[] = [
  {
    key: 'facebook',
    value: 'Facebook',
    icon: {
      pack: 'logos',
      name: 'facebook',
    },
    iconDropdown: {
      pack: 'bi',
      name: 'facebook',
    },
  },
  {
    key: 'linkedin',
    value: 'LinkedIn',
    icon: {
      pack: 'logos',
      name: 'linkedin-icon',
    },
    iconDropdown: {
      pack: 'bi',
      name: 'linkedin',
    },
  },
  {
    key: 'pinterest',
    value: 'Pinterest',
    icon: {
      pack: 'logos',
      name: 'pinterest',
    },
    iconDropdown: {
      pack: 'bi',
      name: 'pinterest',
    },
  },
  {
    key: 'reddit',
    value: 'Reddit',
    icon: {
      pack: 'logos',
      name: 'reddit-icon',
    },
    iconDropdown: {
      pack: 'bi',
      name: 'reddit',
    },
  },
  {
    key: 'threads',
    value: 'Threads',
    icon: {
      pack: 'bi',
      name: 'threads',
    },
  },
  {
    key: 'whatsapp',
    value: 'WhatsApp',
    icon: {
      pack: 'logos',
      name: 'whatsapp-icon',
    },
    iconDropdown: {
      pack: 'bi',
      name: 'whatsapp',
    },
  },
  {
    key: 'email',
    value: 'Mail',
    icon: {
      pack: 'bi',
      name: 'envelope',
    },
  },
];
