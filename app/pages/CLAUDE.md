# Pages — Konventionen für Nuxt-Seiten

Alle Seiten in `app/pages/` folgen einem einheitlichen Pattern: GQL-Fetch → Transform → Anzeige mit SSR-Unterstützung.

## Pflicht-Skeleton für jede Page

```vue
<template>
  <main ref="mainElement" class="garnele-online garnele-online--my-page">
    <go-breadcrumb :items="breadcrumbItems" />

    <div v-if="!isLoading && !error" class="page-content">
      <!-- Seiteninhalt -->
    </div>

    <div v-if="!isLoading && error" class="error">
      <!-- Deutscher Fehlertext, z.B.: -->
      Die gesuchte Seite existiert nicht.
    </div>

    <div v-if="isLoading" class="loading">
      <go-loader-dots variant="spinning" theme="dark" size="md" />
    </div>
  </main>
</template>

<script setup lang="ts">
import type { GetWpXxxQuery } from '#gql';

const mainElement = ref<HTMLElement>();
const title = ref('');
const html = ref('');
const error = ref(false);
const isLoading = ref(true);
const breadcrumbItems = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  // weitere Items ...
]);

const emit = defineEmits(['page-loaded']);

// PFLICHT: SSR/Client-Unterscheidung
const isServerFetch = !import.meta.client;

// Daten fetchen (direkt await, kein useAsyncData nötig)
const responseData = await GqlGetWpXxx();
await handleResponse(responseData);

onMounted(() => {
  // WordPress-Content HTML-Postprocessing (PFLICHT wenn v-html verwendet)
  replaceWpBtns(mainElement.value);
  addLinkStyling(mainElement.value);

  isLoading.value = false;
  emit('page-loaded'); // PFLICHT
});

useHead({
  title: 'Seitentitel',
  meta: [
    { name: 'description', content: '...' },
    { property: 'og:title', content: '... - Garnele-Online.de' },
  ],
});

function handleResponse(response: GetWpXxxQuery) {
  // transformGraphQLResponse() für alle GQL-Antworten
  // handleArticlesGqlData(posts, isServerFetch) für Artikel-Listen
  // error.value = true bei fehlenden Daten
}
</script>
```

## SSR-Text-Rendering (isServerFetch)

`const isServerFetch = !import.meta.client` **muss immer am Anfang** von `<script setup>` stehen.

| Kontext | Methode | Warum |
|---|---|---|
| Meta-Tags (title, description) | immer `removeHtmlTags()` | SSR-sicher, kein HTML in Meta |
| Anzeigetext (h1, p) | `isServerFetch ? removeHtmlTags(val) : decodeEntities(val)` | Hydration-sichere Entities |
| Kurzform | `decodeWpHtml(val, isServerFetch)` | Wrapper-Composable |
| WP-Block-HTML-Content | direkt in `v-html` — kein Decoding | WP liefert fertiges HTML |

## WordPress-HTML-Postprocessing

Auf **jeder** Seite, die WordPress-Content via `v-html` rendert:

```typescript
onMounted(() => {
  replaceWpBtns(mainElement.value);         // .wp-element-button → go-button
  addLinkStyling(mainElement.value);         // Links stylen, externe in _blank
  addLinkStyling(mainElement.value, true);   // Legal-Seiten: ohne Arrow-Icons
});
```

Beide Composables sind auto-importiert. Sie benötigen einen gemounteten DOM-Knoten als Argument.

## Daten-Transform-Übersicht

| Datentyp | Transform-Pipeline |
|---|---|
| Artikel-Liste | `GqlGetWpPosts()` → `transformGraphQLResponse()` → `handleArticlesGqlData(posts, isServerFetch)` → `FormattedArticle[]` |
| Einzelner Artikel | `GqlGetWpPost({ slug })` → `transformGraphQLResponse()` → `.post` direkt verwenden |
| WP-Seite | `GqlGetWpPage({ slug })` → `.pageBy` direkt verwenden (kein Transform nötig) |
| Kategorien | `GqlGetWpCategories()` → `transformGraphQLResponse()` → `.categories` iterieren |

## Breadcrumbs

Immer mit Home-Item beginnen:

```typescript
breadcrumbItems.value = [
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'categories', text: 'Themen', href: '/categories' },
  { id: 'current', text: title.value },  // letztes Item ohne href = aktuelle Seite
];
```

## SEO mit useSchemaOrg (Artikel-Detailseiten)

```typescript
useSchemaOrg([
  defineArticle({
    headline: title.value,
    description: excerpt.value,
    datePublished: publishedDate.value,
    dateModified: formatDate(lastModified.value),
    author: { name: author.value, url: siteUrl },
  }),
  defineBreadcrumb({
    itemListElement: () => breadcrumbItems.value.map((item, index) => ({
      name: item.text,
      item: item.href,
      position: index + 1,
    })),
  }),
]);
```

## Fehlerbehandlung

```typescript
// 404 werfen (nur wenn Seite/Artikel definitiv nicht existiert)
throw createError({ status: 404, statusText: 'Page not Found' });

// Weichen Fehler setzen (Inhalt nicht geladen, aber Seite bleibt zugänglich)
error.value = true;
```

## Middleware

```typescript
definePageMeta({
  middleware: ['dev-pages-client'],    // Nur in APP_ENV=dev zugänglich
});

definePageMeta({
  middleware: ['legal-pages-client'],  // Legal-Seiten-Logik
});
```

## Routing-Besonderheiten

- `[slug].vue` — Catch-All: erst `GqlGetWpPage`, dann Fallback `GqlGetWpPost`, 404 wenn keines gefunden
- `articles/[slug].vue` — Nur WP-Posts (Artikel-Detailseite)
- `categories/[id].vue` — WP Category-**Datenbank-ID** in der URL (nicht der Slug!)
- Topic-Seiten (garnelen/, fische/, krebse/, schnecken/) — Dedizierte Routes mit fester Category-ID

## Checkliste vor Fertigstellung

- [ ] `const isServerFetch = !import.meta.client` gesetzt
- [ ] `replaceWpBtns()` + `addLinkStyling()` in `onMounted` (bei WP-Content)
- [ ] `emit('page-loaded')` in `onMounted`
- [ ] `useHead()` mit title + description + og:title
- [ ] Error-State mit deutschen Fehlermeldungen
- [ ] Breadcrumb-Items mit Home-Start
- [ ] `transformGraphQLResponse()` vor GQL-Daten-Verwendung
- [ ] Category-22-Entwürfe gefiltert (via GQL `categoryNotIn: "22"`)
