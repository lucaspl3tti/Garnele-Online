<template>
  <article class="go-news-article">
    <go-card
      class="go-news-article__card"
      hide-header
      :img-src="article.featuredImage"
      :img-alt="article.title"
    >
      <go-card-title :tag="titleTag">
        <go-link
          :to="article.link"
          class="go-news-article__link"
          :title="article.title"
          theme="dark"
        >
          {{ article.title }}
        </go-link>
      </go-card-title>

      <go-card-text tag="div">
        <div class="go-news-article__info">
          <div class="read-time">
            Lesezeit: {{ article.readTime }}min
          </div>

          <div class="create-date">
            {{ article.postedOn }}
          </div>
        </div>

        <div class="article-meta">
          <div class="article-excerpt" v-html="article.excerpt" />
        </div>
      </go-card-text>

      <template #footer>
        <go-button :to="article.link" variant="secondary" block>
          Zum Artikel
          <go-icon name="arrow-right" pack="bi" size="24" />
        </go-button>
      </template>
    </go-card>

    <client-only>
      <go-badge
        v-if="isNewlyPublished"
        :class="[
          'position-absolute',
          'top-0',
          'start-100',
          'translate-middle',
        ]"
        variant="danger"
        is-notification
        text-indicator
      >
        Neu
      </go-badge>
    </client-only>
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
  position: relative;
  height: 100%;

  &__info {
    display: flex;
    justify-content: space-between;
    font-size: $font-size-smaller-mobile;
  }

  .go-card {
    height: 100%;
    box-shadow: 0 2px 6px 0 rgba($color: $color-black, $alpha: 0.35);
    border: 0 solid $color-gray-400;
    border-radius: 0;
    background-color: $color-white;

    .b-img {
      border-radius: 0;
      aspect-ratio: 16/9;
      object-fit: cover;
    }

    .card-title {
      .news-article__link {
        color: $color-black;

        &:hover,
        &:focus,
        &:active {
          color: $color-black;
        }
      }
    }

    .card-body {
      display: flex;
      flex-flow: column;
    }

    .card-text {
      margin: 0 0 spacing(3);
    }

    .card-footer {
      border: 0;
      border-radius: 0;
      background-color: $color-white;
      padding: spacing(2) spacing(4) spacing(4);
    }
  }

  .article-excerpt p {
    margin: 0;
  }

  .article-keywords {
    display: flex;
    flex-flow: row wrap;
    gap: spacing(2);
  }

  .article-excerpt,
  .article-keywords {
    padding: spacing(3) 0 0;
  }

  .btn {
    margin-top: auto;
  }
}

@include tablet-up {
  .go-news-article {
    &__info {
      font-size: $font-size-smaller;
    }
  }
}

@include desktop-up {
  .go-news-article {
    &__info {
      font-size: $font-size-small;
    }
  }
}
</style>
