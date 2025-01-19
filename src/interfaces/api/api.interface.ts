import type { AuthorId } from '~/src/types/api.types';

// general wordpress interfaces
export interface Dates {
  created: string
  modified: string
}

export interface Content {
  protected: boolean
  rendered: string
}

export interface AuthorMeta {
  author_link: string
  display_name: string
}

// specific wordpress interfaces
export interface WpArticle {
  absolute_dates: Dates
  absolute_dates_time: Dates
  author: AuthorId
  author_meta: AuthorMeta
  categories: number[]
  class_list: string[]
  coauthors: AuthorId[]
  content: Content
  date: string
  date_gmt: string
  excerpt: Content
  featured_img: string
  featured_img_caption: string
  featured_media: number|string
  format: string
  has_changed_category_initially: string|number
  id: number
  link: string
  modified: string
  modified_gmt: string
  ping_status: string
  published_date: string
  publishing_date: string
  relative_dates: Dates
  slug: string
  status: string
  tags: number[]
  title: Content
  type: string
}

export interface WpPage {
  absolute_dates: Dates
  absolute_dates_time: Dates
  author: AuthorId
  author_meta: AuthorMeta
  class_list: string[]
  coauthors: AuthorId[]
  content: Content
  date: string
  date_gmt: string
  excerpt: Content
  featured_img: string
  featured_img_caption: string
  featured_media: number|string
  guid: Content
  id: string|number
  link: string
  menu_order: string|number
  modified: string
  modified_gmt: string
  parent: string|number
  relative_dates: Dates
  slug: string
  status: string
  title: Content
  type: string
}

export interface WpCategory {
  count: string|number
  description: string
  id: string|number
  link: string
  meta: unknown[]
  name: string
  parent: string|number
  slug: string
  taxonomy: string
}

export interface WpTag {
  count: string|number
  description: string
  id: string|number
  meta: unknown[]
  name: string
  slug: string
  taxonomy: string
}

export interface NavItem {
  ID: string|number
  attr_title: string
  classes: string[]
  db_id: string|number
  description: string
  filter: string
  guid: string
  menu_item_parent: string|number
  menu_order: string|number
  object: string
  object_id: string|number
  ping_status: string
  target: string
  title: string
  type: string
  type_label: string
  url: string
}
