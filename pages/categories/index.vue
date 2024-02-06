<template>
  <main class="garnele-online garnele-online--categories">
    <go-breadcrumb :items="breadcrumbItems" />

    <div class="page-content">
      <h1>Themen</h1>

      <h2 class="subheading">Alle Kategorien von Garnele-Online.de</h2>

      <div v-if="!error" class="categories">
        <client-only>
          <article
            v-for="category in categories"
            :key="category.id"
            class="category"
          >
            <b-card>
              <b-card-title tag="h3">
                <nuxt-link :to="category.link" class="hover-underline">
                  {{ category.name }}
                </nuxt-link>
              </b-card-title>

              <b-card-text tag="div">
                <div class="category-description">
                  {{ category.description }}
                </div>
              </b-card-text>

              <template #footer>
                <b-button
                  :to="category.link"
                  variant="secondary"
                  class="btn-block"
                >
                  Zum Thema
                  <go-icon name="arrow-right" pack="bi" size="24" />
                </b-button>
              </template>
            </b-card>
          </article>
        </client-only>
      </div>

      <div v-else class="error">
        Es konnten keine Kategorien gefunden werden.
      </div>
    </div>
  </main>
</template>

<script setup>
const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const self = getCurrentInstance()

const { apiBase } = runtimeConfig.public
const categories = ref([])
const breadcrumbItems = ref([])
const error = ref(false)

const descriptionTexts = [
  'Alles rund um das Thema',
  'Artikel und Information über',
  'Erfahren Sie mehr zu',
]

let categoriesRoute = `${apiBase}/wp/v2/categories?per_page=100&exclude=22`
const categoriesData = await $fetch(categoriesRoute)

await handleCategoriesResponse(categoriesData)

breadcrumbItems.value = [
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'categories', text: 'Themen' },
]

useHead({
  title: 'Themen',
  meta: [
    {
      name: 'description',
      content: 'Alle Kategorien von Garnele-Online.de',
    },
    {
      property: 'og:title',
      content: 'Themen - Garnele-Online.de',
    },
  ],
})

function handleCategoriesResponse(data) {
  if (!data) {
    error.value = true
    return
  }

  error.value = false
  const items = []

  data.forEach((category) => {
    const { id, name, slug, description } = category
    const link = `/categories/${id}`
    let descriptionText

    if (description.length === 0) {
      descriptionText = getRandomArrayItem(descriptionTexts)
      descriptionText += ` "${category.name}"`

      if (slug === 'news') {
        descriptionText = 'Aktuelle Neuigkeiten und Pressemitteilungen'
      }
    } else {
      descriptionText = description
    }

    items.push({
      id,
      name,
      slug,
      link,
      description: descriptionText,
      meta: { ...category },
    })
  })

  categories.value = [...items]
}
</script>

<style lang="scss">
.garnele-online--categories {
  .categories {
    display: grid;
    gap: spacing(4);
    margin-top: spacing(6);
  }

  .category {
    .card {
      height: 100%;
      background-color: $color-white;
      border: 0 solid $color-gray-400;
      border-radius: 8px;
      box-shadow: 0 0 6px 0 rgba($color: $color-black, $alpha: 0.35);

      &-footer {
        border: 0;
        background-color: $color-white;
        padding: spacing(2) spacing(4) spacing(4);
      }
    }
  }
}

@include tablet-up {
  .garnele-online--categories {
    .categories {
      grid-template-columns: repeat(2, 1fr);
      gap: spacing(6);
      margin-top: spacing(8);
    }
  }
}

@include desktop-up {
  .garnele-online--categories {
    .categories {
      grid-template-columns: repeat(3, 1fr);
      gap: spacing(12);
      margin-top: spacing(10);
    }
  }
}
</style>
