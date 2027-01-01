<template>
  <div ref="pageWrapper" class="garnele-online garnele-online--article">
    <go-breadcrumb :items="breadcrumbItems" />

    <div v-if="!isLoading && !error" class="page-content">
      <article class="article">
        <header class="article-header">
          <div
            v-if="categories && categories.length > 0"
            class="article-header__categories"
          >
            <div class="article-header__category">
              {{ categories.map(category => category.name).join(' · ') }}
            </div>
          </div>

          <div class="article-header__head-data">
            <h1 class="article-header__title">{{ title }}</h1>

            <p class="article-header__excerpt" v-html="excerpt" />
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
                  <span v-if="publishedDate" class="create-date">{{ publishedDate }}</span>
                  <span v-if="publishedDate && lastModifiedTime"> · </span>
                  <span v-if="lastModifiedTime" class="last-modified">
                    {{ lastModifiedTime }}
                  </span>
                </p>
              </div>
            </div>

            <div class="article-read-time">
              <go-icon
                pack="bi"
                name="clock"
                size="14"
              />

              {{ readTime }} Min Lesezeit
            </div>

            <div class="article-header__actions">
              <div class="social-sharing">
                <go-social-share
                  :networks="sharingNetworks"
                  :title="title"
                  :description="excerpt"
                />
              </div>

              <div class="article-read">
                <go-speech-synthehis :text="text" />
              </div>
            </div>
          </div>

        </header>

        <section
          :class="[
          'article-content',
          { 'article-content--no-toc': !hasToc },
          ]"
        >
          <aside
            v-if="hasToc"
            :class="['article-toc-sidebar', { 'article-toc-sidebar--open': isMobileTocOpen }]"
          >
            <button
              class="article-toc-sidebar__toggle"
              :aria-expanded="isMobileTocOpen"
              @click="toggleMobileToc"
            >
              <span class="article-toc-sidebar__label">Inhalt</span>
              <go-icon
                name="chevron-down"
                pack="bi"
                size="16"
                has-no-margin
                class="article-toc-sidebar__chevron"
              />
            </button>

            <p class="article-toc-sidebar__label article-toc-sidebar__label--desktop">
              Inhalt
            </p>

            <div class="article-toc-sidebar__content">
              <go-table-of-contents
                content-selector="#articleContent"
                @loaded-headings="onLoadedHeadings"
                @clicked-item="onClickTocItem"
              />
            </div>
          </aside>

          <main ref="mainElement" class="article-content__body">
            <div v-if="showHeroImage" class="article-hero">
              <img
                class="article-hero__image"
                :src="featuredImage"
                :alt="title"
              />
            </div>

            <div id="articleContent" ref="articleElement">
              <WPContent v-if="wpPostData" :node="wpPostData" />
            </div>
          </main>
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
  </div>
</template>

<script setup lang="ts">
import type { WithImagePath } from '#wpnuxt';
import type { PostFragment } from '#build/graphql-operations';
import type {
  GraphQLCategory,
  GraphQLTag,
} from '@/interfaces/api/graphql.interface';
import type {
  BreadcrumbItem,
  TocLoadedHeadingsEvent,
} from '@/interfaces/components/misc.interface';
import type { Meta } from '@unhead/vue';

import { sharingNetworks } from '@/consts/social-sharing.consts';

const runtimeConfig = useRuntimeConfig();
const { siteUrl } = runtimeConfig.public;
const route = useRoute();
const { slug } = route.params as { slug: string };
const pageWrapper = useTemplateRef('pageWrapper');
const articleElement = useTemplateRef('articleElement');
const breakpoints = useBreakpoints();
const activeBreakpoint = breakpoints.active();
const isMobile = computed(() => {
  return activeBreakpoint.value === 'xs' || activeBreakpoint.value === 'sm';
});

const title = ref('');
const excerpt = ref('');
const featuredImage = ref('');
const author = ref('');
const keywords: Ref<GraphQLTag[]> = ref([]);
const html = ref('');
const text = ref('');
const publishedDate = ref('');
const lastModified = ref('');
const lastModifiedTime = ref('');
const readTime: Ref<string|number> = ref('');
const categories: Ref<GraphQLCategory[]> = ref([]);
const mainCategory: Ref<GraphQLCategory|undefined> = ref();

const contentStartsWithImage = computed(() => {
  const trimmed = html.value.trim();
  return trimmed.startsWith('<figure') || trimmed.startsWith('<img');
});

const heroImageInContent = computed(() => {
  if (!featuredImage.value) {
    return false;
  }

  return html.value.includes(featuredImage.value);
});

const showHeroImage = computed(() => {
  return Boolean(featuredImage.value)
    && !contentStartsWithImage.value
    && !heroImageInContent.value;
});

const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([]);
const error = ref(false);
const isLoading = ref(false);
const hasToc = ref(true);

const emit = defineEmits(['page-loaded']);

const isServerFetch = !import.meta.client;

const { data: wpPostData } = await usePostByUri({ uri: slug });

if (!wpPostData.value) {
  throw createError({ status: 404, statusText: 'Article not Found' });
}

if (wpPostData.value.contentTypeName === 'page') {
  await navigateTo(`/${slug}`);
}

const post = wpPostData.value as WithImagePath<PostFragment>;

title.value = isServerFetch
  ? removeHtmlTags(post.title ?? '')
  : decodeEntities(post.title ?? '');

excerpt.value = isServerFetch
  ? removeHtmlTags(post.excerpt ?? '')
  : decodeEntities(post.excerpt ?? '');

author.value = (post as any).author?.node?.name ?? '';
featuredImage.value = post.featuredImage?.node?.sourceUrl ?? '';
html.value = post.content ?? '';
publishedDate.value = post.publishedDate ? formatDate(post.publishedDate) : '';
lastModified.value = post.modified ?? '';

categories.value = ((post as any).categories?.nodes ?? []) as GraphQLCategory[];
mainCategory.value = categories.value[0];

keywords.value = ((post as any).tags?.nodes ?? []) as GraphQLTag[];

text.value = `${removeHtmlTags(title.value)} ${removeHtmlTags(excerpt.value)}`;
readTime.value = calculateReadtime(removeHtmlTags(html.value));

calculateLastModifiedTime();
await getBreadcrumbData();

const siteMeta: Meta[] = buildSeoMeta();

onMounted(async () => {
  if (articleElement.value) {
    text.value = `${text.value} ${articleElement.value.textContent ?? ''}`;
  }

  isLoading.value = false;
  emit('page-loaded');
});

useHead({
  title: title.value,
  meta: [...siteMeta],
});

useSchemaOrg([
  defineArticle({
    headline: title.value,
    description: excerpt.value,
    datePublished: post.publishedDate ?? '',
    dateModified: post.modified ?? '',
    author: [
      {
        name: author.value,
        url: siteUrl,
      },
    ],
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

function buildSeoMeta(): Meta[] {
  const metaData: Meta[] = [
    {
      name: 'description',
      content: removeHtmlTags(excerpt.value),
    },
    {
      property: 'og:type',
      content: 'article',
    },
    {
      property: 'og:url',
      content: `${siteUrl}/beitraege/${slug}`,
    },
    {
      property: 'og:locale',
      content: 'de_DE',
    },
    {
      property: 'og:title',
      content: `${title.value} - Garnele-Online.de`,
    },
    {
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      name: 'twitter:title',
      content: `${title.value} - Garnele-Online.de`,
    },
    {
      name: 'twitter:description',
      content: removeHtmlTags(excerpt.value),
    },
  ];

  if (featuredImage.value) {
    metaData.push(
      { property: 'og:image', content: featuredImage.value },
      { name: 'twitter:image', content: featuredImage.value },
    );
  }

  if (keywords.value.length > 0) {
    metaData.push({
      name: 'keywords',
      content: keywords.value.map((tag) => tag.name).filter(Boolean).join(', '),
    });
  }

  return metaData;
}

async function getBreadcrumbData(): Promise<void> {
  if (!mainCategory.value) {
    return console.error('No main category found');
  }

  const items: BreadcrumbItem[] = [
    { id: 'home', text: 'Garnele-Online.de', href: '/' },
    { id: 'categories', text: 'Themen', href: '/themen' },
    {
      id: 'category',
      text: mainCategory.value.name || '',
      href: `/themen/${mainCategory.value.databaseId}`,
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
  }
}

const isMobileTocOpen = ref(false);

function toggleMobileToc(): void {
  isMobileTocOpen.value = !isMobileTocOpen.value;
}

function onClickTocItem(id: string|number): void {
  const el = document.getElementById(String(id));
  if (!el) {
    return;
  }

  const marginTop = isMobile.value ? 120 : 150;
  const top = el.getBoundingClientRect().top + window.scrollY - marginTop;

  window.scrollTo({ top, behavior: 'smooth' });
  history.pushState(null, '', `${route.path}#${id}`);
  isMobileTocOpen.value = false;
}
</script>

<style lang="scss">
.garnele-online--article {
  .article-header {
    margin: spacing(16) 0 spacing(8);

    &__categories {
      display: flex;
      flex-flow: row wrap;
      gap: spacing(1.5);
    }

    &__category {
      font-family: $font-code;
      font-size: 14px;
    }

    &__head-data {
      font-family: $font-editorial;
    }

    &__excerpt {
      font-style: italic;
      font-size: 24px;
      font-weight: 350;
    }

    &__info {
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

    &__actions {
      display: flex;
      flex-flow: row nowrap;
      align-items: center;
      gap: spacing(2);
    }

    .article-read-time {
      display: flex;
      align-items: center;
      gap: spacing(1.5);
      margin: 0 auto;
      font-family: $font-code;
      font-size: 14px;
      text-transform: uppercase;
    }

    .meta-info {
      font-family: $font-code;
      font-size: 14px;
    }

  }

  .article-hero {
    margin-bottom: spacing(4);
  }

  .article-toc-sidebar {
    display: block;
    margin-bottom: spacing(8);
    border-top: 1px solid $color-gray-200;
    border-right: 1px solid $color-gray-200;
    border-bottom: 1px solid $color-gray-200;
    border-left: 3px solid $color-primary;
    border-radius: 4px;
    overflow: hidden;

    &__toggle {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      border: none;
      border-bottom: 1px solid transparent;
      background: transparent;
      padding: spacing(3) spacing(4);
      color: $color-gray-700;
      font-family: $font-code;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      cursor: pointer;
      transition: color $animation-speed, border-bottom-color $animation-speed;

      &:hover {
        color: $color-gray-900;
      }
    }

    &__label {
      margin: 0;
      color: $color-gray-700;
      font-family: $font-code;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;

      &--desktop {
        display: none;
      }
    }

    &__chevron {
      flex-shrink: 0;
      transition: transform $animation-speed;
    }

    &--open {
      .article-toc-sidebar__toggle {
        border-bottom-color: $color-gray-200;
      }

      .article-toc-sidebar__chevron {
        transform: rotate(180deg);
      }

      .article-toc-sidebar__content {
        max-height: 1500px;
        padding: spacing(4);
      }
    }

    &__content {
      max-height: 0;
      padding-left: spacing(4);
      overflow: hidden;
      transition:
        max-height 0.4s ease,
        padding 0.4s ease;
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

      // stylelint-disable-next-line at-rule-empty-line-before
      @include border($color: $color-secondary, $radius: 50px);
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
      &__info {
        display: grid;
        grid-template-columns: 1fr 1fr;
      }

      .article-meta {
        grid-column: 1 / 3;
        margin-bottom: spacing(2);
      }

      .article-read-time {
        margin: spacing(2) 0;
      }

      .article-toc {
        margin-top: spacing(3);
      }

      .social-sharing {
        .dropdown-toggle {
          min-width: 100px;

          .nuxt-icon {
            margin-left: 0;

            svg {
              margin: -2px 0 0;
            }
          }
        }

        .dropdown-menu {
          right: -40px;
          width: min(180px, 60vw);
        }
      }
    }
  }
}

@include tablet-up {
  .garnele-online--article {
    .article-header {
      &__info {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: spacing(4);
      }

      &__actions {
        justify-content: flex-end;
      }

      .social-sharing {
        .dropdown-menu {
          right: -40px;
          width: 200px;
        }
      }
    }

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

@include desktop-down {
  .garnele-online--article {
    .article-header {
      .social-sharing {
        @include flex($justify: flex-end);
        order: 2;
        margin-left: auto;
      }

      .article-read {
        order: 4;
        margin-left: 0;
      }
    }
  }
}

@include desktop-up {
  .garnele-online--article {
    .article-header {
      .social-sharing {
        order: 4;
      }

      .article-read {
        order: 3;
      }
    }

    .article-content {
      display: grid;
      grid-template-columns: 240px 1fr;
      align-items: start;
      gap: spacing(12);

      &--no-toc {
        grid-template-columns: 1fr;
      }
    }

    .article-toc-sidebar {
      position: sticky;
      top: 120px;
      display: block;
      align-self: start;
      margin-bottom: 0;
      border: none;
      border-radius: 0;
      overflow: visible;

      &__toggle {
        display: none;
      }

      &__label--desktop {
        display: block;
        margin: 0 0 spacing(3);
      }

      &__content {
        max-height: none !important;
        padding: 0 !important;
        overflow: visible;
        transition: none;
      }
    }

    .article-footer {
      padding: spacing(12) 0 spacing(4);
    }
  }
}
</style>
