import type { FormattedArticle } from '@/interfaces/app/articles.interface';
import type { Heading } from '@/types/misc.types';

export interface NewsArticlesProperties {
  articles: FormattedArticle[]
  error: boolean
  additionalClass?: string
  titleTag?: Heading | keyof HTMLElementTagNameMap
  errorWording?: string
  showArticleCount?: boolean
  isHomePage?: boolean
  isAllArticlesPage?: boolean
  isSearchPage?: boolean
}

export interface NewsArticleProperties {
  article: FormattedArticle
  titleTag?: Heading | keyof HTMLElementTagNameMap
}

export interface NewsSearch {
  articlesToSearchThrough: FormattedArticle[]
}
