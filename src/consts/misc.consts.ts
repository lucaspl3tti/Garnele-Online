import type {
  ColorVariant,
  InputType,
  Size,
} from 'bootstrap-vue-next';

import type {
  ColorVariantsBasic,
  LinkTarget,
  LoaderDotsVariants,
  SizeExtra,
} from '@/types/misc.types';

// type consts
export const buttonTypes: string[] = [
  'button',
  'submit',
  'reset',
];

export const colorVariants: ColorVariant[] = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'light',
  'dark',
];

export const colorVariantsBasic: ColorVariantsBasic[] = [
  'primary',
  'secondary',
  'light',
  'dark',
];

export const inputTypes: InputType[] =  [
  'email',
  'password',
  'number',
  'search',
  'tel',
  'url',
  'text',
];

export const linkTarget: LinkTarget[] = [
  '_blank',
  '_self',
  '_parent',
  '_top',
];

export const loaderDotsVariants: LoaderDotsVariants[] = [
  'flashing',
  'elastic',
  'collision',
  'typing',
  'growing',
  'spinning',
  'jumping',
];

export const sizes: Size[] = [
  'sm',
  'md',
  'lg',
];

export const sizesExtra: SizeExtra[] = [
  ...sizes,
  'xs',
  'xl',
];
