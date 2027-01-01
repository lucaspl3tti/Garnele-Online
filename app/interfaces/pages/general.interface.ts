import type { GraphQLCategory } from '@/interfaces/api/graphql.interface';
import type { WpCategory } from '@/interfaces/api/api.interface';
import type { Icon } from '@/interfaces/components/misc.interface';

export interface Category {
  description?: string
  id?: string|number
  link?: string
  name?: string
  slug?: string
  featuredImage?: string
  meta?: WpCategory|GraphQLCategory
}

export interface PageSeoDataItemName {
  name: string
  content: string
}

export interface PageSeoDataItemProperty {
  property: string
  content: string
}

export interface SharingSocialNetwork {
  key: string
  value: string
  icon: Icon
  iconDropdown?: Icon
}
