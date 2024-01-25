<template>
  <main class="garnele-online garnele-online--news">
    <page-content-overview
      heading="Garnele-Online - Alle Beiträge"
      subheading="Hier finden Sie alle Beiträge des Magazins."
      additional-request-options="per_page=30"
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
  ],
})
</script>
