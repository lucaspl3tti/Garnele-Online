<template>
  <ol
    :class="[
      'go-toc-list',
      { 'go-toc-list--sublist': isSubheadingList, 'ms-4': isSubheadingList },
    ]"
  >
    <li
      v-for="(heading, index) in headings"
      :key="index"
      :class="[
        'go-toc-list__item',
        { 'go-toc-list__item--sublist': hasSubheadings(heading) },
      ]"
    >
      <nuxt-link
        class="hover-underline"
        @click="onClickTocItem(heading.id)"
      >
        {{ getListItemIndex(index + 1) }} {{ heading.text }}
      </nuxt-link>

      <go-toc-list
        v-if="heading.subheadings.length"
        :headings="heading.subheadings"
        is-subheading-list
        :subitem-parent-index="getSubItemIndex(index)"
        @clicked-item="onClickTocItem"
      />
    </li>
  </ol>
</template>

<script setup lang="ts">
import type {
  TableOfContentsHeading,
  TableOfContentsListProperties,
} from '@/interfaces/components/misc.interface';

const properties = withDefaults(defineProps<TableOfContentsListProperties>(), {
  headings: undefined,
  isSubheadingList: false,
  subitemParentIndex: 0,
});

const emit = defineEmits(['clicked-item']);

function getSubItemIndex(index: string|number): string|number {
  return Number(properties.subitemParentIndex) === 0
    ? Number(index) + 1
    : `${properties.subitemParentIndex}.${Number(index) + 1}`;
}

function getListItemIndex(index: string|number): string {
  if (!properties.isSubheadingList) {
    return `${index}.`;
  }

  return `${properties.subitemParentIndex}.${index}.`;
}

function hasSubheadings(heading: TableOfContentsHeading): boolean {
  return !!heading.subheadings.length && heading.subheadings.length !== 0;
}

function onClickTocItem(id: string|number): void {
  emit('clicked-item', id);
}
</script>

<style lang="scss">
.go-toc-list {
  @include grid($gap: spacing(2.5));
  margin: 0;
  padding: 0;
  list-style: none;

  a {
    cursor: pointer;
  }

  // &__item {
  //   &--sublist {
  //     margin-bottom: spacing(3);
  //   }
  // }
}
</style>
