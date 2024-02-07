<template>
  <div ref="tocElement" class="go-table-of-contents">
    <go-toc-list :headings="headings" @clicked-item="onClickTocItem" />
  </div>
</template>

<script setup>
import { slugifyWithCounter } from '@sindresorhus/slugify'
const slugify = slugifyWithCounter()

const properties = defineProps({
  contentSelector: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['loaded-headings', 'clicked-item'])

const tocElement = ref('')
const headings = ref([])

onMounted(() => {
  const content = document.querySelector(properties.contentSelector)
  const contentHeadings = content.querySelectorAll('h1, h2, h3, h4, h5, h6')
  const finalHeadings = []

  contentHeadings.forEach((heading) => {
    const id = slugify(heading.textContent)
    heading.id = id

    finalHeadings.push({
      id: id,
      level: Number(heading.tagName.charAt(1)),
      text: heading.textContent,
      subheadings: [],
    })
  })

  headings.value = [...finalHeadings]
  headings.value = [...getGroupedHeadings()]

  emit('loaded-headings', {
    count: headings.value.length,
    el: tocElement.value,
  })
})

function getGroupedHeadings() {
  const headingItems = [...headings.value]

  for (let index = headingItems.length - 1; index >= 0; index--) {
    const currentHeading = headingItems[index]

    const parentHeading = headingItems.findLast((heading, headingIndex) => {
      return heading.level < currentHeading.level && headingIndex < index
    })

    if (!parentHeading) continue

    parentHeading.subheadings.unshift(currentHeading)
    headingItems.splice(index, 1)
  }

  return headingItems
}

function onClickTocItem(id) {
  emit('clicked-item', id)
}
</script>

<style lang="scss">
.go-table-of-contents {
  max-width: 800px;
  margin: spacing(8) auto 0;
  border-radius: 8px;
  padding: spacing(6) spacing(8);
  background-color: rgba($color: $color-success, $alpha: 0.25);
}
</style>
