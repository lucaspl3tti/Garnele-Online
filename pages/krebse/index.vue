<template>
  <main class="garnele-online garnele-online--news">
    <page-content-overview
      heading="Krebse"
      subheading="Hier finden Sie alle Infos und Beiträge rund um Krebse."
      category="8"
    />
  </main>
</template>

<script setup>
useHead({
  title: 'Krebse',
  meta: [
    {
      name: 'description',
      content: 'Alle Infos und Beiträge rund um Krebse.',
    },
    {
      property: 'og:title',
      content: 'Krebse - Garnele-Online.de',
    },
  ],
})
</script>
