<template>
  <main class="garnele-online garnele-online--news">
    <Head>
      <Title>Garnele-Online.de - Alle Beiträge</Title>
      <Meta
        name="description"
        content="Beitrags Übersichtsseite von Garnele-Online.de"
      />
    </Head>

    <PageContentOverview
      heading="Garnele-Online - Alle Beiträge"
      subheading="Hier finden Sie alle Beiträge des Magazins."
      additionalRequestOptions="per_page=60"
      :isAllArticlesPage="true"
    />
  </main>
</template>

<script>
export default {}
</script>
