<template>
  <client-only>
    <div class="news-article">
      <b-card class="news-article__card">
        <b-card-title :tag="titleTag">
          <nuxt-link
            :to="article.link"
            class="news-article__link hover-underline"
          >
            {{ article.title }}
          </nuxt-link>
        </b-card-title>

        <b-card-text>
          <span class="create-date">{{ article.createDate }}</span>
          <span class="article-excerpt" v-html="article.excerpt" />
        </b-card-text>

        <b-button :to="article.link" variant="secondary" class="btn-block">
          Zum Artikel
          <go-icon name="arrow-right" pack="bi" size="24" />
        </b-button>
      </b-card>
    </div>
  </client-only>
</template>

<script setup>
const properties = defineProps({
  article: {
    type: Object,
    default: () => ({}),
    required: true,
  },

  titleTag: {
    type: String,
    default: 'h3',
  },
})
</script>

<style lang="scss">
.news-article {
  height: 100%;

  .card {
    height: 100%;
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

    &-text {
      margin-bottom: spacing(8);
    }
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

@include tablet-up {
  .news-article {
    .create-date {
      font-size: $font-size-smaller;
    }
  }
}

@include desktop-up {
  .news-article {
    .card-text {
      margin-bottom: 3rem;
    }
  }
}
</style>
