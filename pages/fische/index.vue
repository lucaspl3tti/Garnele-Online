<template>
  <main class="garnele-online garnele-online--news">
    <page-content-overview
      heading="Fische"
      subheading="Hier finden Sie alle Infos und Beiträge rund um Fische."
      category="10"
    />
  </main>
</template>

<script setup>
useHead({
  title: 'Fische',
  meta: [
    {
      name: 'description',
      content: 'Alle Infos und Beiträge rund um Fische.',
    },
    {
      property: 'og:title',
      content: 'Fische - Garnele-Online.de',
    },
  ],
})
</script>
