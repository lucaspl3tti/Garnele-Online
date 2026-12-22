# Composables — Konventionen

Alle Composables in `app/composables/` werden von Nuxt automatisch über `imports.dirs: ['composables/**']` importiert — kein expliziter Import nötig.

## Export-Pattern (für Auto-Import-Kompatibilität)

```typescript
// ✅ Richtig: default export function
export default function myComposable(arg: string): string {
  return arg.toUpperCase();
}

// ❌ Falsch: named export — wird NICHT auto-importiert
export function myComposable(arg: string): string { ... }

// ❌ Falsch: export const
export const myComposable = (arg: string) => { ... }
```

## Verzeichnis-Struktur

```
composables/
  helper/           Allgemeine Utility-Composables (Framework-unabhängig)
  wordpress/        WordPress-spezifische Composables
    graphql/        GQL-Response-Transformer
```

| Datei | Beschreibung |
|---|---|
| `helper/checkComponentPropertyValidity.ts` | Runtime-Validierung von Props |
| `helper/decodeEntities.ts` | HTML-Entity-Dekodierung (Client-seitig) |
| `helper/delay.ts` | Promise-basiertes Timeout |
| `helper/formatDate.ts` | Datum formatieren (dd.mm.yyyy) |
| `helper/isTouchDevice.ts` | Touch-Erkennung |
| `helper/removeHtmlTags.ts` | HTML-Tags entfernen (SSR-sicher) |
| `helper/truncateString.ts` | String auf Zeichenanzahl kürzen |
| `helper/useBreakpoints.ts` | Bootstrap-Breakpoints via VueUse |
| `wordpress/addLinkStyling.ts` | WP-Content-Links stylen + externe öffnen |
| `wordpress/calculateReadtime.ts` | Lesezeit aus HTML-Content berechnen |
| `wordpress/decodeWpHtml.ts` | SSR/Client-Switch für WP-Text |
| `wordpress/handleArticlesData.ts` | Legacy-REST: WpArticle → FormattedArticle |
| `wordpress/replaceWpBtns.ts` | WP-Element-Buttons durch go-Buttons ersetzen |
| `wordpress/graphql/handleArticlesGqlData.ts` | GQL: GraphQLArticle[] → FormattedArticle[] |
| `wordpress/graphql/transformGraphQLResponse.ts` | nodes-Wrapper auflösen |

## Auto-importierte Primitiven

Folgendes ist **überall** ohne Import verfügbar:

**Vue Reaktivität**: `ref`, `computed`, `watch`, `watchEffect`, `reactive`, `readonly`, `toRef`, `toRefs`, `shallowRef`, `shallowReactive`

**Vue Lifecycle**: `onMounted`, `onUnmounted`, `onBeforeMount`, `onBeforeUnmount`, `onUpdated`

**Nuxt Composables**: `useRuntimeConfig`, `useRouter`, `useRoute`, `useHead`, `useState`, `useFetch`, `useAsyncData`, `navigateTo`, `createError`, `definePageMeta`, `useTemplateRef`

**Schema.org** (`@nuxtjs/seo`): `useSchemaOrg`, `defineArticle`, `defineBreadcrumb`

**VueUse**: Alle VueUse-Composables via `@vueuse/nuxt`

**Projektspezifisch** (alle Composables in `composables/`): `checkComponentPropertyValidity`, `decodeEntities`, `formatDate`, `removeHtmlTags`, `truncateString`, `useBreakpoints`, `addLinkStyling`, `calculateReadtime`, `decodeWpHtml`, `replaceWpBtns`, `handleArticlesData`, `transformGraphQLResponse`, `handleArticlesGqlData`

## DOM-Operationen

Niemals `document.querySelector` direkt verwenden — immer die `Dom`-Hilfsklasse aus dem Helpers-Submodul:

```typescript
import { Dom } from '@helper/dom.helper';

const el = Dom.get<HTMLElement, HTMLAnchorElement>(container, 'a.my-link');
const els = Dom.getAll<HTMLElement>(container, 'a');
Dom.addClass(el, 'my-class');
Dom.removeClass(el, 'my-class');
Dom.createElement('a', { href: '/foo' });
```

## Array/Objekt-Iteration

Statt `forEach`/`for...of` in Composables, wo möglich `Utilities.iterate()` verwenden:

```typescript
import { Utilities } from '@helper/utilities.helper';

// Funktioniert für Array, Map, Set, NodeList
Utilities.iterate(items, (item) => {
  // ...
});
```

## Typspezifikation

Composables, die Daten zurückgeben, haben immer explizite Return-Types:

```typescript
export default function handleArticlesGqlData(
  responseData: GraphQLArticle[],
  isServerFetch = false,
): FormattedArticle[] {
  // ...
}
```

## Logging

```typescript
// ❌ Verboten
console.log('debug info');

// ✅ Erlaubt
console.warn('Warnung: fehlende Daten');
console.error('Fehler beim Laden');
```
