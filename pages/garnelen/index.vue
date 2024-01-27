<template>
  <main class="garnele-online garnele-online--news">
    <page-content-overview
      heading="Garnelen"
      subheading="Hier finden Sie alle Infos und Beiträge rund um Garnelen."
      category="7"
    />
  </main>
</template>

<script setup>
useHead({
  title: 'Garnelen',
  meta: [
    {
      name: 'description',
      content: 'Alle Infos und Beiträge rund um Garnelen.',
    },
    {
      property: 'og:title',
      content: 'Garnelen - Garnele-Online.de',
    },
  ],
})
</script>
