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
      <a
        :href="`#${heading.id}`"
        class="hover-underline"
        @click="onClickTocItem"
      >
        {{ getListItemIndex(index + 1) }} {{ heading.text }}
      </a>

      <go-toc-list
        v-if="heading.subheadings.length"
        :headings="heading.subheadings"
        is-subheading-list
        :subitem-parent-index="index + 1"
        @clicked-item="onClickTocItem"
      />
    </li>
  </ol>
</template>

<script setup>
const properties = defineProps({
  headings: {
    type: Array,
    default: () => [],
    required: true,
  },

  isSubheadingList: {
    type: Boolean,
    default: false,
  },

  subitemParentIndex: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['clicked-item'])

function getListItemIndex(index) {
  if (!properties.isSubheadingList) return `${index}.`

  return `${properties.subitemParentIndex}.${index}.`
}

function hasSubheadings(heading) {
  if (!heading.subheadings.length) return false
  return true
}

function onClickTocItem() {
  emit('clicked-item')
}
</script>

<style lang="scss">
.go-toc-list {
  display: grid;
  gap: spacing(2.5);
  list-style: none;
  padding: 0;
  margin: 0;

  // &__item {
  //   &--sublist {
  //     margin-bottom: spacing(3);
  //   }
  // }
}
</style>
