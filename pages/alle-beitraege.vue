<template>
  <main class="garnele-online garnele-online--news">
    <page-content-overview
      heading="Garnele-Online - Alle Beiträge"
      subheading="Hier finden Sie alle Beiträge des Magazins."
      :is-all-articles-page="true"
    />
  </main>
</template>

<script setup>
useHead({
  title: 'Alle Beiträge',
  meta: [
    {
      name: 'description',
      content: 'Beitrags Übersichtsseite von Garnele-Online.de',
    },
    {
      property: 'og:title',
      content: 'Alle Beiträge - Garnele-Online.de',
    },
  ],
})
</script>
