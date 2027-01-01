# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Garnele-Online.de is a German online magazine for freshwater aquarium keeping (invertebrates focus). This is a **Nuxt 4** frontend that fetches all content from a **WordPress backend via WPGraphQL** (`nuxt-graphql-client` module). There is no custom backend — the data layer is entirely WordPress.

## Commands

```bash
npm run dev          # Start dev server (default port 3000, configurable via APP_DEV_SERVER_PORT)
npm run build        # Production build
npm run generate     # Static site generation
npm run preview      # Preview production build locally
npm run lint         # Run both ESLint and Stylelint
npm run lintfix      # Auto-fix lint issues in both JS/TS and SCSS
npm run lint:js      # ESLint only
npm run lint:scss    # Stylelint only
npm run cache:clear  # nuxt cleanup
```

CI runs `npm run prepare && npm run lint` on every PR to `main`.

## Environment Variables

Copy `.env.example` to `.env`. Key variables:

| Variable | Purpose |
|---|---|
| `WORDPRESS_URL` | Base URL of the WordPress instance |
| `GRAPHQL_URL` | WPGraphQL endpoint |
| `API_URL` | WordPress REST API base (legacy, mostly unused) |
| `APP_ENV` | `dev` enables Nuxt devtools |
| `ENABLE_DARK_THEME` | `1` to enable dark mode preference |
| `ENABLE_LOCAL_SSL` | `1` to use HTTPS with local cert (`ssl/` dir) |
| `LOCAL_DEV_SSL_URL` | Hostname for local SSL (e.g. `garnele-online.internal.jls`) |

## Architecture

### Data Flow: WordPress → Page

All content comes from WordPress via GraphQL. The flow is:

1. **GQL query** — `GqlXxx()` calls (auto-imported by `nuxt-graphql-client`) using queries defined in `app/queries/*.gql`. Fragments shared across queries live in `app/queries/fragments.gql`.
2. **`transformGraphQLResponse()`** — flattens the GraphQL `nodes` wrapper structure into plain arrays. Called on every raw GQL response before use.
3. **`handleArticlesGqlData()`** — maps raw `GraphQLArticle[]` into typed `FormattedArticle[]`, computing derived fields (slug from WP link, read time, relative "posted on" label, fallback image, etc.).

The legacy REST API path (`handleArticlesData` composable) is kept for compatibility but the primary path is GraphQL.

**Category ID 22 = "Entwurf" (drafts)** — articles in this category are filtered out everywhere, both in GQL queries (`categoryNotIn: "22"`) and in the data transform layer.

### SSR / Client Rendering Pattern

Every page uses:
```ts
const isServerFetch = !import.meta.client;
```

On the server, `removeHtmlTags()` is used to strip HTML (safe for SSR); on the client, `decodeEntities()` preserves HTML entities for display. `decodeWpHtml()` composable wraps this pattern.

### WordPress HTML Post-Processing

After mount, two composables transform the raw WordPress HTML injected via `v-html`:
- **`replaceWpBtns(element)`** — replaces `.wp-element-button` anchor/button elements with styled `go-button`-classed equivalents including the arrow SVG icon.
- **`addLinkStyling(element, isLegalPage?)`** — adds arrow icons to content links, wraps link text in `.link__text > .hover-underline`, and opens external links in `_blank`. Legal pages skip the arrow icon.

Both are called in `onMounted` on every page/article that renders WordPress content.

### Directory Structure

```
app/
  assets/
    fonts/          Custom fonts (DMSans, Newsreader, FiraCode, Manrope)
    icons/          Custom SVGs accessible via pack="go" in <go-icon>
    scss/
      abstracts/    Variables + mixins — auto-injected into every SCSS file
      base/         Global resets, fonts, typography
      components/   Standalone component styles (button, card, icons)
      themes/       Dark theme overrides
      vendor/       Bootstrap 5 customisation
      wordpress/    Styles for WordPress-rendered block content
  components/
    app/            Layout components (header, footer, mega-menu, search)
    go/             Design system components (GoButton, GoIcon, GoCard, etc.)
    page-content/   Page-specific content components
  composables/
    helper/         Generic utilities (formatDate, truncateString, useBreakpoints, etc.)
    wordpress/      WordPress-specific transforms (decodeWpHtml, handleArticlesData, etc.)
      graphql/      GQL response helpers (transformGraphQLResponse, handleArticlesGqlData)
  helpers/          Git submodule (lucaspl3tti/ts-helpers-old) — TS utility classes
  interfaces/       TypeScript interfaces split by domain (api/, app/, components/, pages/)
  middleware/       Route guards (dev-pages, legal-pages, fix-scroll-position)
  pages/            File-based routes
  queries/          *.gql files consumed by nuxt-graphql-client
  types/            Supplementary type aliases
```

### Helpers Submodule

`app/helpers/` is a git submodule (`lucaspl3tti/ts-helpers-old`). It is aliased as `@helper` in `nuxt.config.ts`:

```ts
alias: { '@helper': resolve(__dirname, './app/helpers/helper') }
```

Available classes: `ArrayAccess`, `Dom`, `NativeEventEmitter`, `Formatting`, `ObjectAccess`, `Selector`, `Utilities`. Import directly:

```ts
import { Dom } from '@helper/dom.helper';
import { Utilities } from '@helper/utilities.helper';
```

### Component Naming

Components in `app/components/go/` are auto-imported with the `Go` prefix (e.g. `go/icon.vue` → `<go-icon>`). Components in `app/components/app/` get the `App` prefix. The `go/` components form the internal design system.

### Icon System (`<go-icon>`)

Two icon sources, selected via the `pack` prop:
- `pack="go"` — custom SVGs from `app/assets/icons/` (via `nuxt-icons` module)
- `pack="bi"` (or any Iconify pack) — served via `@nuxt/icon` from icones.js.org

### SCSS Architecture

Abstracts (variables + mixins) are auto-injected into every SCSS file via Vite preprocessor, so they are available everywhere without explicit imports.

Key patterns:
- **Spacing**: `spacing($n)` = `4px × n` (e.g. `spacing(4)` = `16px`)
- **Responsive mixins**: `@include phone-only`, `@include tablet-up`, `@include tablet-down`, `@include desktop-up`, `@include desktop-down`, etc.
- **Layout helpers**: `@include flex(...)`, `@include grid(...)`, `@include border(...)`
- **Font variables**: `$font-body` (Manrope), `$font-editorial` (Newsreader), `$font-code` (FiraCode)
- **Color variables**: `$color-primary` (#064635 dark green), `$color-secondary` (#8e6d33 gold/brown), `$color-background` (#f5f1e8 warm off-white)
- **Dark theme**: classes prefixed `go-theme-dark` added to `<html>` by `@nuxtjs/color-mode`

WordPress block styles (`.wp-block-*`) are handled separately in `app/assets/scss/wordpress/`.

### Routing

- `app/pages/[slug].vue` — catch-all for WordPress pages and posts; first tries `GqlGetWpPage`, falls back to `GqlGetWpPost`, throws 404 if neither found
- `app/pages/beitraege/[slug].vue` — dedicated article detail page
- `app/pages/themen/[id].vue` — articles filtered by WP category database ID
- Dedicated topic pages (`garnelen/`, `fische/`, `krebse/`, `schnecken/`) exist as separate route directories
- `app/middleware/dev-pages.client.ts` — pages using this middleware redirect to `/` outside `APP_ENV=dev`

### Key Modules

| Module | Purpose |
|---|---|
| `nuxt-graphql-client` | GQL client; exposes `Gql*()` auto-imports, types in `#gql` |
| `@bootstrap-vue-next/nuxt` | Bootstrap 5 Vue components |
| `@nuxt/icon` | Iconify-based icon rendering |
| `nuxt-icons` | Custom SVG icons from `assets/icons/` |
| `nuxt-typed-router` | Type-safe `useRouter`/`useRoute` |
| `@nuxtjs/color-mode` | Dark/light theme switching |
| `@nuxtjs/seo` | SEO utilities (`useSeoMeta`, `useSchemaOrg`) |
| `@vueuse/nuxt` | VueUse composables auto-imported |

## Code Style

ESLint rules (from `eslint.config.mjs`):
- Max line length: **100 characters**
- Indent: **2 spaces**, `SwitchCase: 1`
- Quotes: **single**, template literals allowed
- Semicolons: **required**
- Trailing commas: **required in multiline**
- `console.log` is forbidden; `console.warn` and `console.error` are allowed
- `vue/multi-word-component-names` disabled (single-word component names allowed)
- `vue/no-v-html` disabled (v-html is used extensively for WordPress content)
- Max Vue template attributes: 4 on a single line, 1 per line in multiline

Stylelint enforces standard SCSS rules with property ordering (`stylelint-order`).
