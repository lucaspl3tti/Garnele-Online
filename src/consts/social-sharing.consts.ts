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
    key: 'x',
    value: 'X / Twitter',
    icon: {
      pack: 'logos',
      name: 'x',
    },
    iconDropdown: {
      pack: 'bi',
      name: 'twitter-x',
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
    key: 'threads',
    value: 'Threads',
    icon: {
      pack: 'bi',
      name: 'threads',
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
