import type { NavItem } from '@/interfaces/api/api.interface';
import type { GraphQLMenuItem } from '@/interfaces/api/graphql.interface';

export interface AppSocials {
  accounts: AppSocialItem[]
  size?: string
  variant?: 'default' | 'circle'
}

export interface AppSocialItem {
  icon: string
  name: string
  target: string
  text: string
}

export interface AppSearchProperties {
  isNotHiddenInitially?: boolean
}

export interface AppSearchResultCardProperties {
  featuredImage: string
  link: string
  title: string
  meta?: string[]
}

export interface FooterMenuItem {
  name: string
  target: string
  copy: string
}

export interface LoadingIndicatorProperties {
  isPageLoading: boolean
  throttle?: number
  duration?: number
  height?: number
  color?: string
  estimatedProgress?: (duration: number, elapsed: number) => number
}

export interface LoadingIndicatorOptions {
  throttle: number
  duration: number
}

export interface MegaMenuChildToggleProperties {
  title: string
  toggled: boolean
}

export interface MegaMenuItemProperties {
  id: string
  level: number
  menuItem: MegaMenuNavItem
  isChild?: boolean
  parentIsToggled?: boolean
}

export interface MegaMenuItemChildToggleEventDetails {
  event: MouseEvent
  menuItemId: string|number
  level: number
}

export interface MegaMenuNavItem {
  childs: MegaMenuNavItem[]
  id: string|number
  meta: NavItem|GraphQLMenuItem
  order: string|number
  parent: string|number
  slug: string
  title: string
}

export interface MegaMenuLink {
  target: string
  title: string
}

export interface MegaMenuToggleProperties {
  isOpen: boolean
}

export interface MegaMenuPanelProperties {
  items: MegaMenuNavItem[]
  level: number
  panelIndex: number
  parentItem?: MegaMenuNavItem | null
  activeChildId?: string | null
  currentMobilePanelIndex: number
}
