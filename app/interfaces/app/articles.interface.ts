import type { WpArticle } from '@/interfaces/api/api.interface';
import type { GraphQLArticle } from '@/interfaces/api/graphql.interface';

export interface FormattedArticle {
  title: string
  excerpt: string
  link: string
  postedOn: string
  createDate: string
  createDateUnformatted: string
  featuredImage: string
  featuredImageSizes?: {
    height?: string|null
    width?: string|null
    mimeType?: string|null
    name?: string|null
    sourceUrl?: string|null
  }[]
  author: string
  content: string
  readTime: number
  category?: string
  meta?: WpArticle|GraphQLArticle
}
