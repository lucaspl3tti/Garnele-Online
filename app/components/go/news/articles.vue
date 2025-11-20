<template>
  <div class="go-articles">
    <div
      v-if="articles.length > 0 && !error && showArticleCount"
      class="go-articles__count"
    >
      <p>{{ description }}</p>
    </div>

    <div
      v-if="articles.length > 0 && !error"
      :class="['go-articles__news go-news', additionalClass]"
    >
      <go-news-article
        v-for="(article, index) in articles"
        :key="index"
        :article="article"
        :title-tag="titleTag"
      />
    </div>

    <div v-if="error || (!isHomePage && articles.length === 0)" class="error">
      Es konnten keine {{ errorWording }} gefunden werden.
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NewsArticlesProperties } from '@/interfaces/components/news.interface'; // eslint-disable-line max-len

const runtimeConfig = useRuntimeConfig();
const { maxArticlesCount } = runtimeConfig.public;

const properties = withDefaults(defineProps<NewsArticlesProperties>(), {
  articles: undefined,
  error: false,
  additionalClass: '',
  titleTag: 'h3',
  errorWording: 'Artikel',
  showArticleCount: true,
  isHomePage: false,
  isAllArticlesPage: false,
  isSearchPage: false,
});

/* eslint-disable max-len */
checkComponentPropertyValidity(properties.articles, 'articles', 'news-articles', true);
checkComponentPropertyValidity(properties.titleTag, 'title-tag', 'news-articles', true);
checkComponentPropertyValidity(properties.errorWording, 'error-wording', 'news-articles', true);
/* eslint-enable max-len */

const description = computed(() => {
  const articlesCount = properties.articles.length;
  const maxArticles = maxArticlesCount;
  const wording = properties.articles.length === 1 ? 'Beitrag' : 'Beiträge';
  let text;

  if (properties.isAllArticlesPage) {
    text = `${articlesCount} ${wording} von ${maxArticles} Beiträgen geladen`;
  } else if (properties.isSearchPage) {
    text = `${articlesCount} ${wording} gefunden`;
  } else {
    text = `${articlesCount} ${wording} geladen`;
  }

  return text;
});
</script>

<style lang="scss">
.go-articles {
  margin-top: spacing(10);

  &__count {
    font-size: $font-size-small-mobile;
  }
}

.go-news {
  display: grid;
  gap: spacing(8);
}

@include tablet-up {
  .go-articles {
    &__count {
      font-size: $font-size-small;
    }
  }

  .go-news {
    grid-template-columns: repeat(2, 1fr);
  }
}

@include desktop-up {
  .go-news {
    grid-template-columns: repeat(3, 1fr);
    gap: spacing(12);
  }
}
</style>
