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
  author: string
  content: string
  readTime: number
  meta?: WpArticle|GraphQLArticle
}
