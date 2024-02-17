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
    type: [Number, String],
    default: 0,
  },
})

const emit = defineEmits(['clicked-item'])

function getSubItemIndex(index) {
  return properties.subitemParentIndex === 0
    ? index + 1
    : `${properties.subitemParentIndex}.${index + 1}`
}

function getListItemIndex(index) {
  if (!properties.isSubheadingList) return `${index}.`

  return `${properties.subitemParentIndex}.${index}.`
}

function hasSubheadings(heading) {
  if (!heading.subheadings.length) return false
  return true
}

function onClickTocItem(id) {
  emit('clicked-item', id)
}
</script>

<style lang="scss">
.go-toc-list {
  display: grid;
  gap: spacing(2.5);
  list-style: none;
  padding: 0;
  margin: 0;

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
