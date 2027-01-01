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
          <go-card
            :link="category.link"
            link-text="Zum Thema"
            hide-header
            is-full-link
          >
            <template #img>
              <div class="go-card__image-wrapper">
                <img
                  class="go-card__image"
                  :src="category.featuredImage"
                  :alt="category.name"
                />
              </div>
            </template>

            <go-card-title tag="h3">
              {{ category.name }}
            </go-card-title>

            <go-card-text tag="div">
              <div class="category-description">
                {{ category.description }}
              </div>
            </go-card-text>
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
import type { GraphQLCategoriesQueryFormatted } from '@/interfaces/api/graphql.interface';
import type { Category } from '@/interfaces/pages/general.interface';

import { topicImages } from '@/consts/topic-images.consts';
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
  const data: GraphQLCategoriesQueryFormatted = transformGraphQLResponse(response);

  if (!data.categories || data.categories.length === 0) {
    error.value = true;
    return;
  }

  error.value = false;
  const items: Category[] = [];

  Utilities.iterate(data.categories, (category) => {
    const { databaseId: id, name, slug, description } = category;
    const link = `/themen/${slug}`;
    let descriptionText;
    let featuredImage;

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

    if (slug && topicImages[slug]) {
      featuredImage = topicImages[slug];
    } else {
      featuredImage = '/garnele-online-banner.webp';
    }

    let categoryObject: Category = {
      description: descriptionText,
      link,
      featuredImage,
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

  const lastSlugs = ['andere-hobbys', 'sonstiges'];
  categories.value = [...items].sort((a, b) => {
    const aLast = lastSlugs.includes(a.slug ?? '');
    const bLast = lastSlugs.includes(b.slug ?? '');

    if (aLast !== bLast) {
      return aLast ? 1 : -1;
    }

    return (a.name ?? '').localeCompare(b.name ?? '', 'de');
  });
}
</script>

<style lang="scss">
.garnele-online--categories {
  .categories {
    display: grid;
    gap: spacing(4);
    margin-top: spacing(6);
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
