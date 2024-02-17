<template>
  <article class="news-article">
    <b-card
      class="news-article__card"
      :img-src="article.featuredImage"
      :img-alt="article.title"
    >
      <b-card-title :tag="titleTag">
        <nuxt-link
          :to="article.link"
          class="news-article__link hover-underline"
        >
          {{ article.title }}
        </nuxt-link>
      </b-card-title>

      <b-card-text tag="div">
        <div class="news-article__info">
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
      </b-card-text>

      <template #footer>
        <b-button :to="article.link" variant="secondary" class="btn-block">
          Zum Artikel
          <go-icon name="arrow-right" pack="bi" size="24" />
        </b-button>
      </template>
    </b-card>

    <client-only>
      <go-badge
        v-if="isNewlyPublished"
        variant="danger"
        is-notification
        text-indicator
      >
        Neu
      </go-badge>
    </client-only>
  </article>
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

const isNewlyPublished = ref(false)

checkIfArticleIsNew()

onUpdated(() => {
  checkIfArticleIsNew()
})

function checkIfArticleIsNew() {
  const createDate = new Date(properties.article.createDateUnformatted)
  const currentDate = new Date()

  const differenceInMilliseconds = currentDate.getTime() - createDate.getTime()
  const differenceInDays = differenceInMilliseconds / (1000 * 60 * 60 * 24)

  if (differenceInDays > 7) return (isNewlyPublished.value = false)
  isNewlyPublished.value = true
}
</script>

<style lang="scss">
.news-article {
  position: relative;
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
      margin: 0 0 spacing(3);
    }

    &-footer {
      border: 0;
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
  }
}
</style>
