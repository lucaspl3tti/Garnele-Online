<template>
  <article class="go-news-article">
    <go-card
      :link="article.link"
      link-text="Zum Beitrag"
      class="go-news-article__card"
      hide-header
      is-full-link
    >
      <template #img>
        <div class="go-card__image-wrapper">
          <img
            class="go-card__image"
            :src="featuredThumbnail"
            :alt="article.title"
          />

          <div class="go-news-article__badges">
            <go-badge
              v-if="isNewlyPublished"
              class="go-news-article__new-badge"
              variant="danger"
              is-notification
              text-indicator
            >
              Neu
            </go-badge>

            <go-badge
              v-if="article.category"
              class="go-news-article__category-badge"
              variant="light"
            >
              {{ article.category }}
            </go-badge>
          </div>
        </div>
      </template>

      <go-card-title :tag="titleTag">
        {{ article.title }}
      </go-card-title>

      <go-card-text tag="div">
        <div class="article-excerpt" v-html="article.excerpt" />
      </go-card-text>

      <template #footer>
        <div class="go-news-article__info">
          <div class="read-time">
            <go-icon name="clock" pack="bi" size="14" />
            {{ article.readTime }} MIN LESEZEIT
          </div>

          <div class="create-date">
            {{ article.postedOn }}
          </div>
        </div>
      </template>
    </go-card>
  </article>
</template>

<script setup lang="ts">
import type { NewsArticleProperties } from '@/interfaces/components/news.interface'; // eslint-disable-line max-len

const properties = withDefaults(defineProps<NewsArticleProperties>(), {
  article: undefined,
  titleTag: 'h3',
});

checkComponentPropertyValidity(
  properties.article,
  'article',
  'news-article',
  true,
);

const isNewlyPublished = ref(false);
const featuredThumbnail = computed(() => {
  if (properties.article.featuredImageSizes) {
    let thumbnail = properties.article.featuredImageSizes.find(
      (size) => size.name === 'medium_large',
    )?.sourceUrl;

    if (!thumbnail) {
      thumbnail = '/garnele-online-banner.webp';
    }

    return thumbnail;
  }

  return properties.article.featuredImage;
});

checkIfArticleIsNew();

function checkIfArticleIsNew() {
  const createDate = new Date(properties.article.createDateUnformatted);
  const currentDate = new Date();

  const differenceInMilliseconds = currentDate.getTime() - createDate.getTime();
  const differenceInDays = differenceInMilliseconds / (1000 * 60 * 60 * 24);

  if (differenceInDays > 7) {
    return isNewlyPublished.value = false;
  }

  isNewlyPublished.value = true;
}
</script>

<style lang="scss">
.go-news-article {
  height: 100%;

  &__badges {
    position: absolute;
    top: spacing(3);
    left: spacing(3);
    display: flex;
    flex-flow: row wrap;
    align-items: center;
    gap: spacing(1);
  }

  &__category-badge,
  &__new-badge {
    font-family: $font-code;
    font-size: 12px;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  &__info {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: spacing(3);
    padding-top: spacing(2);
    color: $color-gray-700;
    font-family: $font-code;
    font-size: $font-size-smaller-mobile;
    letter-spacing: 0.04em;
    text-transform: uppercase;

    .read-time {
      display: flex;
      align-items: center;
      gap: spacing(1.5);
    }
  }

  .article-keywords {
    display: flex;
    flex-flow: row wrap;
    gap: spacing(2);
    padding: spacing(3) 0 0;
  }
}
</style>
