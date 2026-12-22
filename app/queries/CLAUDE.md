# GQL Queries — WPGraphQL Konventionen

Alle Dateien in diesem Verzeichnis sind GraphQL-Queries für das **WPGraphQL**-Plugin auf dem WordPress-Backend. Das `nuxt-graphql-client` Modul liest sie beim Build und generiert automatisch TypeScript-Typen und `GqlXxx()` Composable-Funktionen.

## Kritische Pflichtregeln

### 1. Draft-Filter ist IMMER Pflicht

Jede Query, die Posts/Artikel abruft, **muss** den Draft-Filter enthalten:

```graphql
posts(
  where: {
    categoryNotIn: "22",  # ← IMMER, niemals weglassen!
    ...
  }
)
```

Kategorie-ID 22 = "Entwurf". Fehlt dieser Filter, erscheinen unveröffentlichte Entwürfe im Frontend.

### 2. Fragments immer verwenden

Niemals Post-Felder inline deklarieren — immer das Fragment aus `fragments.gql` nutzen:

```graphql
# ✅ Richtig
nodes {
  ...postFields
}

# ❌ Falsch — Felder inline wiederholen
nodes {
  title
  content
  excerpt
  ...
}
```

### 3. Nach jeder Änderung: `npm run prepare`

Nach dem Hinzufügen oder Ändern einer `.gql`-Datei **muss** `npm run prepare` ausgeführt werden, damit `nuxt-graphql-client` neue TypeScript-Typen in `#gql` generiert.

## Naming-Konvention → Auto-generierte Funktionen

Query-Name (PascalCase) → `GqlXxx()` Funktion und `GetWpXxxQuery` TypeScript-Typ:

| Query Name | Generierte Funktion | Generierter Typ |
|---|---|---|
| `GetWpPosts` | `GqlGetWpPosts()` | `GetWpPostsQuery` |
| `GetWpPost` | `GqlGetWpPost({ slug })` | `GetWpPostQuery` |
| `GetWpPage` | `GqlGetWpPage({ slug })` | `GetWpPageQuery` |
| `GetWpCategories` | `GqlGetWpCategories()` | `GetWpCategoriesQuery` |
| `SearchWpPosts` | `GqlSearchWpPosts({ searchValue })` | `SearchWpPostsQuery` |

**Namens-Schema**: `GetWpX` (Singular) für einzelne Ressource, `GetWpXs` → nein, lieber `GetWpPosts`/`GetWpCategories` für Listen, `SearchWpX` für Suche.

## Standard-Variablen-Set für Post-Listen

```graphql
query GetWpPostsByFoo(
  $fooId: Int!,
  $amount: Int = 50,
  $after: String = null,
  $orderBy: [PostObjectsConnectionOrderbyInput] = [{field: DATE, order: DESC}]
) {
  posts(
    where: {
      fooId: $fooId,
      categoryNotIn: "22",
      orderby: $orderBy
    },
    first: $amount,
    after: $after
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      ...postFields
    }
  }
}
```

## Verfügbare Fragments (`fragments.gql`)

| Fragment | On | Enthält |
|---|---|---|
| `postFields` | `Post` | author, categories, content, date, excerpt, featuredImage, guid, link, modified, publishedDate, publishingDate, slug, status, tags, terms, title, uri |
| `authorFields` | `User` | name, nickname, username |
| `categoryFields` | `Category` | count, databaseId, description, name, slug |
| `imageFields` | `MediaItem` | caption, mimeType, sizes, srcSet, sourceUrl, title, mediaDetails.sizes |
| `tagFields` | `Tag` | count, databaseId, description, name, slug |
| `termFields` | `TermNode` | name |
| `MenuItemFields` | `MenuItem` | databaseId, description, label, order, parentDatabaseId, path, target, title, uri |

## WPGraphQL `where`-Klausel Felder (Posts)

| Feld | Typ | Beschreibung |
|---|---|---|
| `categoryId` | `Int` | Einzelne Kategorie (databaseId) |
| `categoryIn` | `[String]` | Mehrere Kategorien einschließen |
| `categoryNotIn` | `[String]` | Kategorien ausschließen (**immer "22" angeben**) |
| `tagId` | `String` | Tag nach databaseId filtern (**String, nicht Int!**) |
| `search` | `String` | Volltextsuche |
| `orderby` | `[PostObjectsConnectionOrderbyInput]` | Sortierung |

**Achtung**: `tagId` ist in WPGraphQL ein **String**, auch wenn die databaseId eine Zahl ist.

## Dateizuordnung

| Datei | Inhalt |
|---|---|
| `wp-posts.gql` | Post/Artikel-Queries (GetWpPosts, GetWpPost, GetWpPostsByCategory, etc.) |
| `wp-categories.gql` | Kategorie-Queries |
| `wp-page.gql` | Statische WP-Seiten (GetWpPage) |
| `wp-tags.gql` | Tag-Queries |
| `wp-menu.gql` | Navigation/Menü-Queries |
| `fragments.gql` | Alle geteilten Fragments (hier niemals Queries schreiben) |

Vor dem Hinzufügen einer neuen Query: prüfen ob sie nicht schon in der jeweiligen Datei existiert.

## TypeScript-Integration

```typescript
import type { GetWpPostsQuery } from '#gql';

const data = await GqlGetWpPosts({ amount: 10 });
// data ist: GetWpPostsQuery (mit nodes-Wrapper, noch nicht transformiert)

// Immer transformieren vor Verwendung:
const formatted = transformGraphQLResponse(data);
```
