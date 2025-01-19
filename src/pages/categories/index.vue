<template>
  <main class="garnele-online garnele-online--categories">
    <go-breadcrumb :items="breadcrumbItems" />

    <div class="page-content">
      <h1>Themen</h1>

      <h2 class="subheading">
        Alle Kategorien von Garnele-Online.de
      </h2>

      <div v-if="!error" class="categories">
        <article
          v-for="category in categories"
          :key="category.id"
          class="category"
        >
          <go-card hide-header>
            <go-card-title tag="h3">
              <go-link
                v-if="category.link"
                :to="category.link"
                class="hover-underline"
                :title="category.name || 'Kategorie'"
              >
                {{ category.name }}
              </go-link>

              <span v-else>
                {{ category.name }}
              </span>
            </go-card-title>

            <go-card-text tag="div">
              <div class="category-description">
                {{ category.description }}
              </div>
            </go-card-text>

            <template #footer>
              <go-button
                :to="category.link"
                variant="secondary"
                block
              >
                Zum Thema
                <go-icon name="arrow-right" pack="bi" size="24" />
              </go-button>
            </template>
          </go-card>
        </article>
      </div>

      <div v-else class="error">
        Es konnten keine Kategorien gefunden werden.
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import type { GetWpCategoriesQuery } from '#gql';
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';
import type { GraphQLCategoriesQueryFormatted } from '@/interfaces/api/graphql.interface'; // eslint-disable-line max-len
import type { Category } from '@/interfaces/pages/general.interface';

import { ArrayAccess } from '@helper/array-access.helper';
import { ObjectAccess } from '@helper/object-access.helper';
import { Utilities } from '@helper/utilities.helper';

const categories: Ref<Category[]> = ref([]);
const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([]);
const error = ref(false);

const emit = defineEmits(['page-loaded']);

const descriptionTexts = ($title: string) => {
  return [
    `Alles rund um das Thema ${$title}`,
    `Artikel und Information über ${$title}`,
    `Erfahren Sie mehr zu ${$title}`,
    `Finden Sie interessante Fakten zu ${$title}`,
    `Wissenswertes rund um ${$title}`,
    `Neuigkeiten und Details über ${$title}`,
  ];
};

const categoriesData = await GqlGetWpCategories();
await handleCategoriesResponse(categoriesData);

breadcrumbItems.value = [
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'categories', text: 'Themen' },
];

onMounted(() => {
  emit('page-loaded');
});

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
});

function handleCategoriesResponse(response: GetWpCategoriesQuery) {
  const data: GraphQLCategoriesQueryFormatted = transformGraphQLResponse(response); // eslint-disable-line max-len

  if (!data.categories || data.categories.length === 0) {
    error.value = true;
    return;
  }

  error.value = false;
  const items: Category[] = [];

  Utilities.iterate(data.categories, (category) => {
    const { databaseId: id, name, slug, description } = category;
    const link = `/categories/${id}`;
    let descriptionText;

    if (!description || description.length === 0) {
      if (category.name) {
        descriptionText = ArrayAccess.getRandomItem(descriptionTexts(category.name)); // eslint-disable-line max-len
      }

      if (slug === 'news') {
        descriptionText = 'Aktuelle Neuigkeiten und Pressemitteilungen';
      }
    } else {
      descriptionText = description;
    }

    let categoryObject: Category = {
      description: descriptionText,
      link,
      meta: { ...category },
    };

    if (id) {
      categoryObject = ObjectAccess.addProperty(categoryObject, 'id', id);
    }

    if (name) {
      categoryObject = ObjectAccess.addProperty(categoryObject, 'name', name);
    }

    if (slug) {
      categoryObject = ObjectAccess.addProperty(categoryObject, 'slug', slug);
    }

    items.push(categoryObject);
  });

  categories.value = [...items];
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
      box-shadow: 0 0 6px 0 rgba($color: $color-black, $alpha: 0.35);
      @include border(0, $color: $color-gray-400, $radius: 0);
      background-color: $color-white;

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
