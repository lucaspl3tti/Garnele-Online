<template>
  <main class="garnele-online garnele-online--category">
    <go-breadcrumb :items="breadcrumbItems" />

    <page-content-overview
      v-if="categoryId"
      :heading="title"
      :subheading="description"
      :category="categoryId"
      show-article-count
    >
      <template #below-heading>
        <section
          v-if="subcategories.length > 0"
          :class="[
            'category-subcategories',
            { 'category-subcategories--fits-desktop': subcategories.length <= 4 },
          ]"
        >
          <h3 class="category-subcategories__heading">Unterkategorien</h3>

          <div
            :class="[
              'category-subcategories__grid',
              { 'category-subcategories__grid--collapsed': !isSubcategoriesExpanded },
            ]"
          >
            <article
              v-for="sub in subcategories"
              :key="sub.id"
              class="subcategory-card"
            >
              <nuxt-link v-if="sub.link" :to="sub.link" class="subcategory-card__full-link" />
              <div class="subcategory-card__image-wrapper aspect-ratio-1x1 aspect-ratio-md-4x3">
                <img
                  class="subcategory-card__image"
                  :src="sub.featuredImage"
                  :alt="sub.name"
                />
              </div>

              <div class="subcategory-card__body">
                <h4 class="subcategory-card__title">{{ sub.name }}</h4>
                <p class="subcategory-card__description">{{ sub.description }}</p>
                <div class="subcategory-card__action">
                  Zum Thema
                  <go-icon name="arrow-right" pack="bi" size="18" />
                </div>
              </div>
            </article>
          </div>

          <button
            v-if="subcategories.length > 2"
            class="category-subcategories__toggle"
            @click="toggleSubcategories"
          >
            {{ isSubcategoriesExpanded ? 'Weniger anzeigen' : 'Alle Unterkategorien anzeigen' }}
            <go-icon
              :name="isSubcategoriesExpanded ? 'chevron-up' : 'chevron-down'"
              pack="bi"
              size="16"
            />
          </button>
        </section>

        <h3 v-if="subcategories.length > 0" class="articles-heading">Beiträge</h3>
      </template>
    </page-content-overview>
  </main>
</template>

<script setup lang="ts">
import type { Category } from '@/interfaces/pages/general.interface';
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';

import { topicImages } from '@/consts/topic-images.consts';

const route = useRoute();
const { slug } = route.params as { slug: string };
const { siteUrl } = useRuntimeConfig().public;
const title = ref('');
const description = ref('');
const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([]);
const subcategories = ref<Category[]>([]);
const isSubcategoriesExpanded = ref(false);
const categoryId = ref<string|number|null>(null);

const emit = defineEmits(['page-loaded']);

const categoryData = await GqlGetWpCategoryBySlug({ slug: slug });
const { category } = categoryData;

if (!category || !category.name) {
  throw createError({
    statusCode: 404,
    message: 'Kategorie wurde nicht gefunden oder hat invalide Daten.',
  });
}

categoryId.value = category.databaseId;
title.value = category.name;
description.value = `Alle Infos und Beiträge rund um die Kategorie "${title.value}".`; // eslint-disable-line max-len

breadcrumbItems.value = [
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'categories', text: 'Themen', href: '/themen' },
  { id: 'category', text: title.value },
];

if (category.children?.nodes?.length) {
  subcategories.value = category.children.nodes
    .filter(child => child.databaseId && child.name)
    .map(child => ({
      id: child.databaseId!,
      name: child.name!,
      slug: child.slug ?? '',
      link: `/themen/${child.slug}`,
      featuredImage: child.slug && topicImages[child.slug]
        ? topicImages[child.slug]
        : '/garnele-online-banner.webp',
      description: child.description?.trim()
        ? child.description
        : `Alle Infos und Beiträge zu "${child.name}"`,
    }));
}

function toggleSubcategories(): void {
  isSubcategoriesExpanded.value = !isSubcategoriesExpanded.value;
}

onMounted(() => {
  emit('page-loaded');
});

useHead({
  title: title.value,
  meta: [
    {
      name: 'description',
      content: description.value,
    },
    {
      property: 'og:type',
      content: 'website',
    },
    {
      property: 'og:url',
      content: `${siteUrl}/themen/${slug}`,
    },
    {
      property: 'og:locale',
      content: 'de_DE',
    },
    {
      property: 'og:title',
      content: `${title.value} - Garnele-Online.de`,
    },
    {
      property: 'og:image',
      content: `${siteUrl}/garnele-online-banner.webp`,
    },
  ],
});
</script>

<style lang="scss">
.garnele-online--category {
  .category-subcategories {
    margin-bottom: 0;
    border-bottom: 1px solid $color-gray-200;
    padding-bottom: spacing(10);

    &__heading {
      margin: spacing(8) 0 spacing(5);
      border-left: 3px solid $color-primary;
      padding-left: spacing(3);
      font-family: $font-code;
      font-size: 18px;
      text-transform: uppercase;
    }

    &__grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: spacing(3);

      &--collapsed .subcategory-card:nth-child(n + 3) {
        display: none;
      }
    }

    &__toggle {
      display: flex;
      align-items: center;
      gap: spacing(1.5);
      margin-top: spacing(4);
      border: none;
      background: transparent;
      padding: 0;
      color: $color-secondary;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: color $animation-speed;

      &:hover {
        color: $color-secondary-700;
      }
    }
  }

  .articles-heading {
    margin: spacing(10) 0 spacing(5);
    border-left: 3px solid $color-primary;
    padding-left: spacing(3);
    font-family: $font-code;
    font-size: 20px;
    text-transform: uppercase;
  }

  .subcategory-card {
    display: flex;
    flex-direction: row;
    border: 1px solid $color-gray-150;
    border-radius: 12px;
    background-color: $color-white;
    overflow: hidden;
    transition: all 0.2s ease-in-out;
    cursor: pointer;

    &:hover {
      box-shadow: 0 24px 40px -28px rgba($color-black, 18%);
      translate: 0 -4px;

      .subcategory-card__action {
        color: $color-secondary-700;

        .nuxt-icon svg,
        .nuxt-icon span {
          translate: spacing(1) 0;
        }
      }
    }

    &__full-link {
      position: absolute;
      inset: 0;
    }

    &__image-wrapper {
      flex-shrink: 0;
      width: 40%;
    }

    &__image {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    &__body {
      display: flex;
      flex-flow: column;
      padding: spacing(3) spacing(4);
    }

    &__title {
      margin: 0 0 spacing(2);
      font-family: $font-editorial;
      font-size: 16px;
    }

    &__description {
      flex: 1;
      margin: 0 0 spacing(3);
      color: $color-gray-700;
      font-size: 13px;
    }

    &__action {
      display: inline-flex;
      align-items: center;
      gap: spacing(1.5);
      margin-top: auto;
      border-top: 1px solid $color-gray-200;
      padding-top: spacing(2);
      color: $color-secondary;
      font-size: 14px;
      transition: color $animation-speed;

      .nuxt-icon svg,
      .nuxt-icon span {
        transition: translate $animation-speed;
      }
    }
  }
}

@include desktop-up {
  .garnele-online--category {
    .category-subcategories {
      &__grid {
        grid-template-columns: repeat(2, 1fr);
        gap: spacing(4);

        &--collapsed .subcategory-card:nth-child(3) {
          display: flex;
        }

        &--collapsed .subcategory-card:nth-child(4) {
          display: flex;
        }

        &--collapsed .subcategory-card:nth-child(n + 5) {
          display: none;
        }
      }

      &--fits-desktop .category-subcategories__toggle {
        display: none;
      }
    }

    .subcategory-card {
      &__image-wrapper {
        width: 200px;
      }

      &__body {
        padding: spacing(4) spacing(5);
      }

      &__title {
        font-size: 20px;
      }

      &__description {
        font-size: 15px;
      }
    }
  }
}
</style>
