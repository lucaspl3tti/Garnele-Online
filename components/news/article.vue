<template>
  <div class="news-article">
    <b-card
      class="news-article__card"
      :img-src="article.featuredImage"
      :img-alt="article.title"
    >
      <b-card-title :tag="titleTag">
        <a :href="article.link" class="news-article__link hover-underline">
          {{ article.title }}
        </a>
      </b-card-title>

      <b-card-text tag="div">
        <div class="news-article__info">
          <div class="read-time">Lesezeit: {{ article.readTime }}min</div>
          <div class="create-date">{{ article.createDate }}</div>
        </div>
        <div class="article-excerpt" v-html="article.excerpt" />
      </b-card-text>

      <b-button :href="article.link" variant="secondary" class="btn-block">
        Zum Artikel
        <client-only>
          <go-icon name="arrow-right" pack="bi" size="24" />
        </client-only>
      </b-button>
    </b-card>
  </div>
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

function placeholder() {} // eslint-disable-line
</script>

<style lang="scss">
.news-article {
  height: 100%;

  &__info {
    display: flex;
    justify-content: space-between;
    font-size: $font-size-smaller-mobile;
  }

  .card {
    height: 100%;
    background-color: $color-white;
    border: 0 solid $color-gray-400;
    border-radius: 8px;
    box-shadow: 0 0 6px 0 rgba($color: $color-black, $alpha: 0.35);

    &-img {
      border-top-left-radius: 8px;
      border-top-right-radius: 8px;
      aspect-ratio: 16/9;
      object-fit: cover;
    }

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
      margin: 0;
      margin-bottom: spacing(8);
    }
  }

  .article-excerpt p {
    margin: spacing(3) 0 0;
  }

  .btn {
    margin-top: auto;
  }
}

@include tablet-up {
  .news-article {
    &__info {
      font-size: $font-size-smaller;
    }
  }
}

@include desktop-up {
  .news-article {
    &__info {
      font-size: $font-size-small;
    }

    .card-text {
      margin-bottom: 3rem;
    }
  }
}
</style>
