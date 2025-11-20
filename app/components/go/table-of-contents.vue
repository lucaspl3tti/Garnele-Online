<template>
  <div ref="tocElement" class="go-table-of-contents">
    <go-toc-list :headings="headings" @clicked-item="onClickTocItem" />
  </div>
</template>

<script setup lang="ts">
import type {
  TableOfContentsProperties,
  TableOfContentsHeading,
  TocLoadedHeadingsEvent,
} from '@/interfaces/components/misc.interface';

import { Dom } from '@/helpers/helper/dom.helper';
import { Utilities } from '@/helpers/helper/utilities.helper';
import { slugifyWithCounter } from '@sindresorhus/slugify';
const slugify = slugifyWithCounter();

const properties = withDefaults(defineProps<TableOfContentsProperties>(), {
  contentSelector: undefined,
});

checkComponentPropertyValidity(properties.contentSelector, 'content-selector', 'table-of-contents', true); // eslint-disable-line max-len

const emit = defineEmits(['loaded-headings', 'clicked-item']);

const tocElement = ref();
const headings: Ref<TableOfContentsHeading[]> = ref([]);

onMounted(() => {
  const content = Dom.get(document, properties.contentSelector);

  if (!content) {
    return;
  }

  const contentHeadings = content.querySelectorAll('h1, h2, h3, h4, h5, h6');
  const finalHeadings: TableOfContentsHeading[] = [];

  Utilities.iterate(contentHeadings, (heading: HTMLHeadingElement) => {
    if (!heading.textContent) {
      return;
    }

    const id = slugify(heading.textContent);
    heading.id = id;

    finalHeadings.push({
      id: id,
      level: Number(heading.tagName.charAt(1)),
      text: heading.textContent,
      subheadings: [],
    });
  });

  headings.value = [...finalHeadings];
  headings.value = [...getGroupedHeadings()];

  const eventData: TocLoadedHeadingsEvent = {
    count: headings.value.length,
    el: tocElement.value,
  };

  emit('loaded-headings', eventData);
});

function getGroupedHeadings(): TableOfContentsHeading[] {
  const headingItems = [...headings.value];

  for (let index = headingItems.length - 1; index >= 0; index--) {
    const currentHeading = headingItems[index];

    if (!currentHeading) {
      continue;
    }

    const parentHeading = headingItems.findLast((heading, headingIndex) => {
      return heading.level < currentHeading.level && headingIndex < index;
    });

    if (!parentHeading) {
      continue;
    }

    parentHeading.subheadings.unshift(currentHeading);
    headingItems.splice(index, 1);
  }

  return headingItems;
}

function onClickTocItem(id: string|number): void {
  emit('clicked-item', id);
}
</script>

<style lang="scss">
.go-table-of-contents {
  max-width: 800px;
  margin: spacing(8) auto 0;
  border-radius: 0;
  background-color: rgba($color: $color-success, $alpha: 0.25);
  padding: spacing(6) spacing(8);
}
</style>
