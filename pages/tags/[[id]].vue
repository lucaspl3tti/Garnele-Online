<template>
  <main class="garnele-online garnele-online--news">
    <page-content-overview
      :heading="title"
      :subheading="description"
      :tag="id"
    />
  </main>
</template>

<script setup>
const route = useRoute()
const id = route.params.id
const runtimeConfig = useRuntimeConfig()
const self = getCurrentInstance()

console.log(id)

const { apiBase } = runtimeConfig.public
const title = ref('')
const description = ref('')

const tagData = await $fetch(`${apiBase}/wp/v2/tags/${id}`, {})
title.value = tagData.name
description.value = `Alle Beiträge rund um das Thema "${tagData.name}"`

useHead({
  title: title.value,
  meta: [
    {
      name: 'description',
      content: description.value,
    },
    {
      property: 'og:title',
      content: `${title.value} - Garnele-Online.de`,
    },
  ],
});
</script>
