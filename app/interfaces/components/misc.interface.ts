import type {
  ButtonType,
  ColorVariant,
  Size,
} from 'bootstrap-vue-next';

import type {
  ColorVariantsBasic,
  ColorVariantsMainOnly,
  LinkTarget,
  LoaderDotsVariants,
  SizeExtra,
} from '@/types/misc.types';

import type { SharingSocialNetwork } from '@/interfaces/pages/general.interface'; // eslint-disable-line max-len

// badge component
export interface BadgeProperties {
  variant?: ColorVariant
  size?: SizeExtra
  to?: string
  href?: string
  isNotification?: boolean
}

// breadcrumb component
export interface BreadcrumbProperties {
  items: BreadcrumbItem[]
}

export interface BreadcrumbItem {
  id: string
  text: string
  href?: string
}

// button component
export interface ButtonProperties {
  block?: boolean
  disabled?: boolean
  href?: string
  isIconBtn?: boolean
  loading?: boolean
  pill?: boolean
  pressed?: boolean
  size?: Size
  squared?: boolean
  tag?: keyof HTMLElementTagNameMap
  to?: string
  type?: ButtonType
  variant?: ColorVariant|null
}

// card component
export interface CardProperties {
  showFooterAlways?: boolean
  hideHeader?: boolean
  imgSrc?: string
  imgAlt?: string
  link?: string
  linkText?: string
  isFullLink?: boolean
}

// container component
export interface ContainerProperties {
  size?: Size
  isFluid?: boolean
}

// dropdown component
export interface DropdownProperties {
  id: string
  variant?: ColorVariantsMainOnly
  size?: Size
  buttonClasses?: string[]
  buttonText?: string
  buttonIcon?: Icon
  buttonIconSize?: string|number
  dropdownMenuClasses?: string[]
  dropdownRole?: string
  dropdownItems?: DropdownItem[]
  dropdownShowActiveItem?: boolean
  dropdownIconSize?: string|number
  initialActiveIndex?: number
}

export interface DropdownItem {
  key: string
  value: string
  icon?: Icon
}

// filtering component
export interface FilteringProperties {
  id: string
  filterOptions: DropdownItem[]
  initialIndex?: number
}

// icon component
export interface IconProperties {
  name?: string
  pack?: string
  size?: string | number
  color?: string
  hasNoMargin?: boolean
  hasNoDefaultAnimation?: boolean
}

export interface Icon {
  name: string
  pack: string
}

// link component
export interface LinkProperties {
  to: string
  title: string
  theme?: ColorVariantsBasic
  target?: LinkTarget
  isExternal?: boolean
  noUnderline?: boolean
}

// loader component
export interface LoaderDotsProperties {
  variant?: LoaderDotsVariants,
  theme?: ColorVariantsBasic
  size?: SizeExtra
}

// page content overview component
export interface PageContentOverviewProperties {
  heading: string
  subheading?: string
  category?: string|number
  tag?: string|number
  articlesPerRequest?: string|number
  showArticleCount?: boolean
  isAllArticlesPage?: boolean
  isHomePage?: boolean,
  additionalRequestOptions?: string|string[]
}

// social share component
export interface SocialShareProperties {
  networks: SharingSocialNetwork[]
  isNoDropdown?: boolean
  title?: string
  description?: string
}

// speech synthehis component
export interface SpeechSynthehisProperties {
  text: string
}

// table of contents component
export interface TableOfContentsProperties {
  contentSelector: string
}

export interface TableOfContentsListProperties {
  headings: TableOfContentsHeading[]
  isSubheadingList?: boolean
  subitemParentIndex?: string|number
  activeId?: string | null
}

export interface TableOfContentsHeading {
  id: string
  level: number
  text: string
  subheadings: TableOfContentsHeading[]
}

export interface TocLoadedHeadingsEvent {
  count: number,
  el: any,
}

// toast component
export interface ToastProperties {
  variant?: ColorVariant
  title?: string
  errorMessage?: string
  showErrorDevDetails?: boolean
  error?: string
}

// lightbox component
export interface LightboxProperties {
  image: { src: string; alt: string }
}
