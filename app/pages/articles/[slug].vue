<template>
  <main ref="mainElement" class="garnele-online garnele-online--article">
    <go-breadcrumb :items="breadcrumbItems" />

    <div v-if="!isLoading && !error" class="page-content">
      <article class="article">
        <header class="article-header">
          <div class="article-header__title">
            <h1>{{ title }}</h1>

            <p v-html="excerpt" />
          </div>

          <div
            :class="[
              'article-header__info',
              { 'article-header__info--no-toc': !hasToc },
            ]"
          >
            <div class="article-meta">
              <div class="article-author">
                <p>Von {{ author }}</p>
              </div>

              <div class="article-meta__other">
                <p class="meta-info">
                  <span class="create-date">{{ publishedDate }}</span>
                  <span class="read-time">
                    | {{ readTime }}min Lesezeit
                  </span>

                  <span class="last-modified">
                    <br />{{ lastModifiedTime }}
                  </span>
                </p>
              </div>
            </div>

            <div v-if="hasToc" class="article-toc">
              <p
                :class="['article-toc__toggle', { show: isOpenToc }]"
                @click="onClickTocToggle"
              >
                Inhaltsverzeichnis
                <go-icon name="chevron-down" pack="bi" size="20" />
              </p>
            </div>

            <div class="social-sharing">
              <go-social-share :networks="sharingNetworks" />
            </div>

            <div class="article-read">
              <go-speech-synthehis :text="text" />
            </div>
          </div>

          <div class="article-header__toc">
            <transition>
              <go-table-of-contents
                v-show="isOpenToc"
                content-selector="#articleContent"
                @loaded-headings="onLoadedHeadings"
                @clicked-item="onClickTocItem"
              />
            </transition>
          </div>
        </header>

        <section class="article-content">
          <div id="articleContent" ref="articleElement" v-html="html" />
        </section>

        <footer class="article-footer">
          <div class="more-on-topic">
            <div class="more-on-topic__title">
              <p class="h6">
                Mehr zum Thema
              </p>
            </div>

            <div class="more-on-topic__topics">
              <go-badge
                v-for="keyword in keywords"
                :key="keyword.databaseId!"
                pill
                size="sm"
                :title="keyword.name"
                :to="`/tags/${keyword.databaseId}`"
                variant="secondary"
              >
                {{ keyword.name }}
              </go-badge>
            </div>
          </div>

          <div class="social-sharing">
            <div class="social-sharing__title">
              <p class="h6">
                Teilen
              </p>
            </div>

            <go-social-share :networks="sharingNetworks" is-no-dropdown />
          </div>
        </footer>
      </article>
    </div>

    <div v-if="!isLoading && error" class="error">
      Der gesuchte Artikel existiert nicht.
    </div>

    <div v-if="isLoading" class="loading">
      <go-loader-dots variant="spinning" theme="dark" size="md" />
    </div>
  </main>
</template>

<script setup lang="ts">
import type { GetWpPostQuery } from '#gql';
import type {
  GraphQLArticle,
  GraphQLArticleQueryFormatted,
  GraphQLCategory,
  GraphQLTag,
} from '@/interfaces/api/graphql.interface';
import type {
  BreadcrumbItem,
  TocLoadedHeadingsEvent,
} from '@/interfaces/components/misc.interface';
import type { Meta } from '@unhead/vue';
import type { RouteLocationNormalizedGeneric } from 'vue-router';

import { sharingNetworks } from '@/consts/social-sharing.consts';

import { ObjectAccess } from '@helper/object-access.helper';
import { Utilities } from '@helper/utilities.helper';

const runtimeConfig = useRuntimeConfig();
const { siteUrl } = runtimeConfig.public;
const route = useRoute();
const router = useRouter();
const { slug } = route.params as { slug: string };
const mainElement = ref();
const articleElement = ref();
const breakpoints = useBreakpoints();
const activeBreakpoint = breakpoints.active();
const isMobile = computed(() => {
  return activeBreakpoint.value === 'xs' || activeBreakpoint.value === 'sm';
});

const title = ref('');
const excerpt = ref('');
const featuredImage = ref('');
const author = ref('');
const tags: Ref<GraphQLTag[]> = ref([]);
const keywords: Ref<GraphQLTag[]> = ref([]);
const html = ref('');
const text = ref('');
const publishedDate = ref('');
const lastModified = ref('');
const lastModifiedTime = ref('');
const readTime: Ref<string|number> = ref('');
const categories: Ref<GraphQLCategory[]> = ref([]);
const mainCategory: Ref<GraphQLCategory|undefined> = ref();

const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([]);
const error = ref(false);
const isLoading = ref(false);
const hasToc = ref(true);
const isOpenToc = ref(false);
const tocElement = ref();

const emit = defineEmits(['page-loaded']);

const isServerFetch = !import.meta.client;
const articleData = await GqlGetWpPost({ slug: slug });
if (articleData?.post?.contentTypeName === 'page') {
  console.error('Trying to fetch data from normal page as article. Please check your configuration.'); // eslint-disable-line max-len
}

const siteMeta: Meta[] = await getSeoData(articleData);
await handleResponseData(articleData);
await calculateLastModifiedTime();
await getBreadcrumbData();
readTime.value = calculateReadtime(removeHtmlTags(html.value));
text.value = `
  ${removeHtmlTags(title.value)}
  ${removeHtmlTags(excerpt.value)}
`;

onMounted(async () => {
  if (articleData?.post?.contentTypeName === 'page') {
    return navigateTo(`/${slug}`);
  }

  replaceWpBtns(mainElement.value);
  addLinkStyling(mainElement.value);

  if (articleElement.value) {
    text.value = `
      ${text.value}
      ${articleElement.value.textContent}
    `;
  }

  // readTime.value = calculateReadtime(html.value);
  isLoading.value = false;
  emit('page-loaded');
});

useHead({
  title: `${title.value} - Artikel`,
  meta: [...siteMeta],
});

useSchemaOrg([
  defineArticle({
    headline: title.value,
    description: excerpt.value,
    datePublished: publishedDate.value,
    dateModified: formatDate(lastModified.value),
    author: {
      name: author.value,
      url: siteUrl,
    },
  }),
  defineBreadcrumb({
    itemListElement: () => breadcrumbItems.value.map((breadcrumbItem, index) => {
      return {
        name: breadcrumbItem.text,
        item: breadcrumbItem.href,
        position: index + 1,
      };
    }),
  }),
]);

async function getSeoData(response: GetWpPostQuery): Promise<Meta[]> {
  const data: GraphQLArticleQueryFormatted = transformGraphQLResponse(response);
  const { post } = data;

  if (!post || ObjectAccess.length(post) === 0) {
    error.value = true;
    return [];
  }

  if (post.title) {
    title.value = removeHtmlTags(post.title);
  }

  if (post.excerpt) {
    excerpt.value = removeHtmlTags(post.excerpt);
  }

  if (post.featuredImage && post.featuredImage.sourceUrl) {
    featuredImage.value = post.featuredImage.sourceUrl;
  }

  await getPostKeywords(post);

  const metaData = [
    {
      name: 'description',
      content: excerpt.value,
    },
    {
      property: 'og:title',
      content: `${title.value} - Artikel - Garnele-Online.de`,
    },
  ];

  if (featuredImage.value && featuredImage.value !== '') {
    metaData.push({
      property: 'og:image',
      content: featuredImage.value,
    });
  }

  if (keywords.value.length !== 0) {
    let formattedTags = '';

    keywords.value.forEach((tag) => {
      if (formattedTags.length === 0) {
        return (formattedTags = `${tag.name}`);
      }

      formattedTags = `${formattedTags}, ${tag.name}`;
    });

    metaData.push({
      name: 'keywords',
      content: formattedTags,
    });
  }

  return metaData;
}

async function getPostKeywords(data: GraphQLArticle): Promise<void> {
  const { tags } = data;
  const foundTags: GraphQLTag[] = [];

  if (!tags || tags.length === 0) {
    return;
  }

  Utilities.iterate(tags, (tag) => {
    if (tag.name) {
      foundTags.push(tag);
    }
  });

  keywords.value = [...foundTags];
}

async function handleResponseData(
  response: GetWpPostQuery,
): Promise<void> {
  const data: GraphQLArticleQueryFormatted = transformGraphQLResponse(response);
  const { post } = data;

  if (!post || ObjectAccess.length(post) === 0) {
    error.value = true;
    return;
  }

  error.value = false;

  if (post.title) {
    title.value = isServerFetch
      ? removeHtmlTags(post.title)
      : decodeEntities(post.title);
  }

  if (post.excerpt) {
    excerpt.value = isServerFetch
      ? removeHtmlTags(post.excerpt)
      : decodeEntities(post.excerpt);
  }

  if (post.author && post.author.name) {
    author.value = post.author.name;
  }

  if (post.content) {
    html.value = post.content;
  }

  if (post.publishedDate) {
    publishedDate.value = formatDate(post.publishedDate);
  }

  if (post.modified) {
    lastModified.value = post.modified;
  }

  if (post.categories) {
    categories.value = post.categories;
    mainCategory.value = categories.value[0];
  }

  if (post.tags) {
    tags.value = post.tags;
  }
}

async function getBreadcrumbData(): Promise<void> {
  if (!mainCategory.value) {
    return console.error('No main category found');
  }

  const items: BreadcrumbItem[] = [
    { id: 'home', text: 'Garnele-Online.de', href: '/' },
    { id: 'categories', text: 'Themen', href: '/categories' },
    {
      id: 'category',
      text: mainCategory.value.name || '',
      href: `/categories/${mainCategory.value.databaseId}`,
    },
    { id: 'article', text: title.value, href: route.path },
  ];

  breadcrumbItems.value = [...items];
}

function calculateLastModifiedTime(): void {
  const lastModifiedDate = new Date(lastModified.value);
  const currentDate = new Date();

  const differenceInMilliseconds = currentDate.getTime() - lastModifiedDate.getTime();
  const differenceInMinutes = Math.floor(differenceInMilliseconds / (1000 * 60));
  const differenceInHours = Math.floor(differenceInMilliseconds / (1000 * 60 * 60));
  const differenceInDays = Math.floor(differenceInMilliseconds / (1000 * 60 * 60 * 24));

  if (differenceInDays < 14) {
    let label = 'vor ';

    if (differenceInMinutes < 60) {
      label += `${differenceInMinutes}`;
      label += differenceInMinutes > 1 ? ' Minuten' : ' Minute';
    } else if (differenceInHours < 24) {
      label += `${differenceInHours}`;
      label += differenceInHours > 1 ? ' Stunden' : ' Stunde';
    } else {
      label += `${differenceInDays}`;
      label += differenceInDays > 1 ? ' Tagen' : ' Tag';
    }

    lastModifiedTime.value = `Zuletzt ${label} aktualisiert`;
  } else {
    lastModifiedTime.value = `Zuletzt am ${formatDate(lastModifiedDate)} aktualisiert`;
  }
}

function onLoadedHeadings(event: TocLoadedHeadingsEvent): void {
  if (event.count < 1) {
    hasToc.value = false;
    return;
  }

  tocElement.value = event.el;
}

function onClickTocToggle(): void {
  isOpenToc.value = !isOpenToc.value;
}

async function onClickTocItem(id: string|number): Promise<void> {
  const marginTop = isMobile.value ? 120 : 150;
  let paddingTop = tocElement.value.offsetHeight;
  paddingTop += marginTop;

  router.options.scrollBehavior = (to) => getRouterOptions(to, paddingTop);

  isOpenToc.value = false;
  await router.push({ hash: `#${id}` });

  router.options.scrollBehavior = (to) => getRouterOptions(to, marginTop);
}

function getRouterOptions(
  to: RouteLocationNormalizedGeneric,
  paddingTop: number|undefined,
): Promise<false|ScrollOptions> {
  if (to.hash) {
    return Promise.resolve({
      el: to.hash,
      top: paddingTop,
      behavior: 'smooth',
    });
  }

  return Promise.resolve({
    behavior: 'smooth',
  });
}
</script>

<style lang="scss">
.garnele-online--article {
  .article-header {
    margin: 0 0 spacing(8);

    &__info {
      @include flex(
        row wrap,
        $justify: space-between,
        $align: center,
        $gap: spacing(2),
      );
      margin: spacing(6) 0 0;
      border-top: 1px solid $color-gray-300;
      border-bottom: 1px solid $color-gray-300;
      padding: spacing(2) 0;

      &--no-toc {
        .article-read {
          margin-left: auto;
          margin-right: 2px;
        }
      }

      p {
        margin: 0;
      }
    }

    .meta-info {
      font-size: 16px;
    }

    .article-meta {
      flex: 0 0 calc(75% - spacing(1));
    }

    .social-sharing {
      flex: 0 0 calc(25% - spacing(1));
    }

    .article-toc {
      font-size: 18px;
      text-align: left;

      &__toggle {
        @include flex($align: center, $gap: spacing(1.5));
        cursor: pointer;
        transition: color $animation-speed;

        &:hover {
          color: $color-secondary;
        }

        .nuxt-icon svg,
        .nuxt-icon span {
          transform: rotate(0);
          transition: transform $animation-speed;
        }

        &.show {
          .nuxt-icon svg,
          .nuxt-icon span {
            transform: rotate(180deg);
          }
        }
      }
    }
  }

  .article-footer {
    @include grid($gap: spacing(4));
    margin-top: spacing(8);
    padding: spacing(6) 0 spacing(3);

    .social-sharing {
      margin-top: spacing(4);
    }

    .more-on-topic,
    .social-sharing {
      &__title {
        margin: 0 0 spacing(2);
        border-bottom: 1px solid $color-gray-300;

        h6 {
          margin: 0;
          padding-bottom: spacing(1);
        }
      }
    }
  }

  .more-on-topic {
    &__topics {
      @include flex(row wrap, $gap: spacing(2));
    }

    .keyword {
      margin: 0;
      @include border($color: $color-secondary, $radius: 50px); // stylelint-disable-line at-rule-empty-line-before
      background-color: $color-secondary;
      padding: spacing(1) spacing(4);
      color: $color-white;
      font-size: 12px;
      transition: border-color $animation-speed,
        background-color $animation-speed;

      &:hover {
        border-color: $color-secondary-700;
        background-color: $color-secondary-700;
      }
    }
  }
}

@include tablet-down {
  .garnele-online--article {
    .article-header {
      .article-toc {
        margin-top: spacing(3);
      }

      .social-sharing {
        .dropdown-toggle {
          width: 40px;
          min-width: 40px;

          .btn-text {
            display: none;
          }

          .nuxt-icon {
            margin-left: 0;

            svg {
              margin: -2px 0 0;
            }
          }
        }

        .dropdown-menu {
          right: 0;
          width: auto;
        }
      }
    }
  }
}

@include tablet-up {
  .garnele-online--article {
    .article-footer {
      grid-template-columns: 2fr 1fr;
      justify-content: space-between;
      gap: spacing(20);
      padding: spacing(8) 0 spacing(3);

      .social-sharing {
        @include flex(column);
        margin-top: 0;

        &__title {
          width: 100%;
          text-align: left;
        }
      }

      .more-on-topic,
      .social-sharing {
        &__title {
          margin: 0 0 spacing(4);
        }
      }
    }

    .more-on-topic {
      .keyword {
        font-size: 16px;
      }
    }
  }
}

@include between-tablet-and-desktop {
  .garnele-online--article {
    .article-header {
      .article-meta,
      .social-sharing {
        flex: 0 0 calc(50% - spacing(1));
      }
    }
  }
}

@include desktop-down {
  .garnele-online--article {
    .article-header {
      .article-meta {
        order: 1;
      }

      .social-sharing {
        @include flex($justify: flex-end);
        order: 2;
      }

      .article-toc {
        order: 3;
      }

      .article-read {
        order: 4;
      }
    }
  }
}

@include desktop-up {
  .garnele-online--article {
    .article-header {
      .article-meta,
      .social-sharing {
        flex: 0 0 auto;
      }

      .social-sharing {
        order: 4;
      }

      .article-toc {
        margin: 0 auto;
      }

      .article-read {
        order: 3;
      }
    }

    .article-footer {
      padding: spacing(12) 0 spacing(4);
    }
  }
}
</style>
