<template>
  <main class="garnele-online garnele-online--news">
    <page-content-overview
      heading="Garnele-Online - News"
      subheading="Hier finden Sie alle aktuellen Artikel bzgl. Neuigkeiten und Pressemitteilungen."
      category="3"
    />
  </main>
</template>

<script setup>
useHead({
  title: 'News',
  meta: [
    {
      name: 'description',
      content:
        'Aktuelle Neuigkeiten und Pressemitteilungen aus der Welt der Süßwasseraquaristik.',
    },
    {
      property: 'og:title',
      content: 'News - Garnele-Online.de',
    },
  ],
})
</script>
