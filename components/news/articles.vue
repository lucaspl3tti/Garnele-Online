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
      <BCard
        v-for="(article, index) in articles"
        :key="index"
        class="news-article"
      >
        <BCardTitle>
          <NuxtLink :to="article.link" class="news-article__link">
            {{ article.title }}
          </NuxtLink>
        </BCardTitle>

        <BCardText>
          <span class="create-date">{{ article.createDate }}</span>
          <span class="article-excerpt" v-html="article.excerpt" />
        </BCardText>

        <BButton :to="article.link" variant="primary" class="btn-block">
          Zum Artikel
          <Icon
            name="bi:arrow-right"
            size="24"
            color="currentColor"
            class="bi-arrow-right"
          />
        </BButton>
      </BCard>
    </div>

    <div v-if="error || articles.length === 0" class="error">
      Es konnten keine {{ errorWording }} gefunden werden.
    </div>
  </div>
</template>

<script>
export default {
  props: {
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

    errorWording: {
      type: String,
      default: 'Artikel',
    },

    showArticleCount: {
      type: Boolean,
      default: true,
    }
  },
}
</script>

<style lang="scss">
.articles {
  margin-top: spacing(10);

  &__count {
    font-size: $font-size-small-mobile;
  }
}

.news {
  display: flex;
  flex-flow: column;
  gap: spacing(4);

  .card {
    height: 320px;
    background-color: $color-white;
    border: 0 solid $color-gray-400;
    border-radius: 8px;
    box-shadow: 0 0 6px 0 rgba($color: $color-black, $alpha: 0.35);

    &-title {
      .news-article__link {
        color: $color-black;

        &:hover,
        &:focus,
        &:active {
          color: $color-black;
        }
      }
    }

    &-body {
      display: flex;
      flex-flow: column;
    }

    .create-date {
      font-size: $font-size-small-mobile;
    }

    .article-excerpt p {
      margin-bottom: 0;
    }

    .btn {
      margin-top: auto;
    }
  }
}

@include tablet-up {
  .articles {
    &__count {
      font-size: $font-size-small;
    }
  }

  .news {
    flex-flow: row wrap;

    .card {
      height: 400px;
      flex: 0 0 calc(50% - spacing(4));
      max-width: calc(50% - spacing(4));

      .create-date {
        font-size: $font-size-smaller;
      }
    }
  }
}

@include tablet-portrait-up {
  .news {
    .card {
      height: 320px;
    }
  }
}

@include desktop-up {
  .news {
    gap: spacing(12);

    .card {
      height: 420px;
      flex: 0 0 calc(33.333% - (spacing(24) / 3));
      max-width: calc(33.333% - (spacing(24) / 3));
    }
  }
}

@media (min-width: 1400px) {
  .news {
    .card {
      height: 380px;
    }
  }
}

@include desktop-large-up {
  .news {
    .card {
      height: 320px;
    }
  }
}
</style>
