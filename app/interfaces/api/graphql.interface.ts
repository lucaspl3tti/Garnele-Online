// GraphQL general interfaces
export interface PostOrderbyInput {
  field: 'AUTHOR' |
    'COMMENT_COUNT' |
    'DATE' |
    'IN' |
    'MENU_ORDER' |
    'MODIFIED' |
    'NAME_IN' |
    'PARENT' |
    'PUBLISHED_DATE' |
    'SLUG' |
    'TITLE'
  order: 'ASC' | 'DESC'
}

export interface GraphQLRequestConfig {
  amount: number
  categoryId: number|undefined
  tagId: string|undefined
  after: string|undefined
  orderBy?: PostOrderbyInput[]
}

export interface GraphQlResponse {
  data: {
    [key: string]: any
  }

  extensions: {
    debug?: GraphQlDebugItem[]
  }
}

export interface GraphQlDebugItem {
  type: string
  message: string
}

// GraphQL endpoint interfaces
export interface GraphQlPage extends GraphQlResponse {
  data: {
    pageBy: {
      content: string
      id: string
      modified: string | Date
      title: string
      uri: string
    }
  }
}

// GraphQL data interfaces
export interface GraphQLArticlesQueryFormatted {
  posts: GraphQLArticle[]
  pageInfo?: {
    endCursor?: string
    hasNextPage?: boolean
  }
}

export interface GraphQLArticleQueryFormatted {
  post: GraphQLArticle
}

export interface GraphQLCategoriesQueryFormatted {
  categories: GraphQLCategory[]
}

export interface GraphQLArticle {
  author?: GraphQLAuthor|null
  categories?: GraphQLCategory[]|null
  content?: string|null
  contentTypeName: string
  databaseId: number
  date?: string|null
  dateGmt?: string|null
  excerpt?: string|null
  featuredImage?: GraphQLImage|null
  guid?: string|null
  link?: string|null
  modified?: string|null
  modifiedGmt?: string|null
  publishedDate?: string|null
  publishingDate?: string|null
  slug?: string|null
  status?: string|null
  tags?: GraphQLTag[]|null
  terms?: GraphQLTerm[]|null
  title?: string|null
  uri?: string|null
}

export interface GraphQLAuthor {
  name?: string|null
  nickname?: string|null
  username?: string|null
}

export interface GraphQLCategory {
  count?: number|null
  databaseId?: number|null
  description?: string|null
  name?: string|null
  slug?: string|null
  children?: { nodes: GraphQLCategory[] } | null
}

export interface GraphQLImage {
  caption?: string|null
  mimeType?: string|null
  sizes?: string|null
  srcSet?: string|null
  sourceUrl?: string|null
  title?: string|null
  mediaDetails?: {
    sizes?: {
      height?: string|null
      width?: string|null
      mimeType?: string|null
      name?: string|null
      sourceUrl?: string|null
    }[]
  }
}

export interface GraphQLTag {
  count?: number|null
  databaseId?: number|null
  description?: string|null
  name?: string|null
  slug?: string|null
}

export interface GraphQLTerm {
  name?: string|null
}

export interface GraphQLMenuItem {
  childItems: GraphQLMenuItem[],
  databaseId?: number|null
  description?: string|null
  label?: string|null
  order?: number|null
  parentDatabaseId?: number|null
  path?: string|null
  target?: string|null
  title?: string|null
  uri?: string|null
}
