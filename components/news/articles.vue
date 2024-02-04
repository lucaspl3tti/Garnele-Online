<template>
  <div class="articles">
    <div
      v-if="articles.length > 0 && !error && showArticleCount"
      class="articles__count"
    >
      <p>
        {{ articles.length }}
        <span v-if="articles.length === 1">Beitrag</span>
        <span v-else>Beiträge</span>
        gefunden
      </p>
    </div>

    <div
      v-if="articles.length > 0 && !error"
      :class="['articles__news news', additionalClass]"
    >
      <news-article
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

<script setup>
const properties = defineProps({
  articles: {
    type: Array,
    default: () => [],
    required: true,
  },

  error: {
    type: Boolean,
    default: false,
    required: true,
  },

  additionalClass: {
    type: String,
    default: '',
  },

  titleTag: {
    type: String,
    default: 'h3',
  },

  errorWording: {
    type: String,
    default: 'Artikel',
  },

  showArticleCount: {
    type: Boolean,
    default: true,
  },

  isHomePage: {
    type: Boolean,
    default: false,
  },
})

// eslint-disable-next-line
function placeholder() {}
</script>

<style lang="scss">
.articles {
  margin-top: spacing(10);

  &__count {
    font-size: $font-size-small-mobile;
  }
}

.news {
  display: grid;
  gap: spacing(4);
}

@include tablet-up {
  .articles {
    &__count {
      font-size: $font-size-small;
    }
  }

  .news {
    grid-template-columns: repeat(2, 1fr);
  }
}

@include desktop-up {
  .news {
    grid-template-columns: repeat(3, 1fr);
    gap: spacing(12);
  }
}
</style>
