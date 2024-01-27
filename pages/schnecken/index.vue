<template>
  <main class="garnele-online garnele-online--news">
    <page-content-overview
      heading="Schnecken"
      subheading="Hier finden Sie alle Infos und Beiträge rund um Schnecken."
      category="24"
    />
  </main>
</template>

<script setup>
useHead({
  title: 'Schnecken',
  meta: [
    {
      name: 'description',
      content: 'Alle Infos und Beiträge rund um Schnecken.',
    },
    {
      property: 'og:title',
      content: 'Schnecken - Garnele-Online.de',
    },
  ],
})
</script>
