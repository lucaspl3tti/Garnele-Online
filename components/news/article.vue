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

        <div class="article-meta">
          <div class="article-keywords">
            <b-badge
              v-for="keyword in keywords"
              :key="keyword.slug"
              variant="primary"
            >
              {{ keyword.name }}
            </b-badge>
          </div>

          <div class="article-excerpt" v-html="article.excerpt" />
        </div>
      </b-card-text>

      <template #footer>
        <b-button :href="article.link" variant="secondary" class="btn-block">
          Zum Artikel
          <client-only>
            <go-icon name="arrow-right" pack="bi" size="24" />
          </client-only>
        </b-button>
      </template>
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

const runtimeConfig = useRuntimeConfig()
const { apiBase } = runtimeConfig.public
const keywords = ref([])

getPostKeywords(properties.article.meta)

async function getPostKeywords(data) {
  const { tags } = data
  const firstTags = tags.slice(0, 3)
  const foundTags = []

  for (const tagId of firstTags) {
    const tag = await $fetch(`${apiBase}/wp/v2/tags/${tagId}`, {})
    foundTags.push(tag)
  }

  keywords.value = [...foundTags]
}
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
    padding: spacing(3) 0 spacing(3);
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
