# go/ Design System — Komponenten-Konventionen

Dieses Verzeichnis enthält das interne Design-System von garnele-online.de. Jede Datei hier ist eine wiederverwendbare Vue 3 SFC-Komponente mit dem Präfix `go-`.

## Auto-Import-Regeln

- `go/foo.vue` → `<go-foo>`
- `go/foo/index.vue` → `<go-foo>`
- `go/foo/bar.vue` → `<go-foo-bar>`
- Komponenten sind **nicht** explizit zu importieren — Nuxt importiert sie automatisch

## Bootstrap Vue Next Wrapper-Pattern

**Jede** go/-Komponente kapselt eine oder mehrere BVN-Komponenten (`b-*`). Niemals BVN-Komponenten direkt in Pages oder anderen Templates verwenden — immer die go/-Wrapper nutzen.

```vue
<!-- ✅ Richtig -->
<go-button variant="primary" to="/foo">Klick mich</go-button>

<!-- ❌ Falsch — BVN direkt verwenden -->
<b-button variant="primary" href="/foo">Klick mich</b-button>
```

## Props-Interface Pattern

Jede Komponente bekommt ein TypeScript-Interface in `app/interfaces/components/misc.interface.ts` mit dem Suffix `Properties`.

```typescript
// In app/interfaces/components/misc.interface.ts
export interface FooProperties {
  variant?: ColorVariant
  size?: Size
  disabled?: boolean
  to?: string
}
```

Typen aus Bootstrap Vue Next (`ColorVariant`, `Size`, `ButtonType`, etc.) direkt via `import type { ... } from 'bootstrap-vue-next'` importieren. Projektspezifische Typen aus `app/types/misc.types.ts`.

## withDefaults Pattern

```vue
<script setup lang="ts">
import type { FooProperties } from '@/interfaces/components/misc.interface';
import { colorVariants, sizes } from '@/consts/misc.consts';

const properties = withDefaults(defineProps<FooProperties>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  to: undefined,
});

// Enum-artige Props validieren
checkComponentPropertyValidity(properties.variant, 'variant', 'foo', true, colorVariants);
checkComponentPropertyValidity(properties.size, 'size', 'foo', true, sizes);
</script>
```

`checkComponentPropertyValidity(value, propName, componentName, required, allowedValues?)` ist auto-importiert. Wirft zur Laufzeit einen Fehler, wenn ein ungültiger Wert übergeben wird.

## Verfügbare Konstanten (`app/consts/misc.consts.ts`)

| Konstante | Werte |
|---|---|
| `colorVariants` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'light' \| 'dark'` |
| `colorVariantsBasic` | `'primary' \| 'secondary' \| 'light' \| 'dark'` |
| `sizes` | `'sm' \| 'md' \| 'lg'` |
| `sizesExtra` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` |
| `buttonTypes` | `'button' \| 'submit' \| 'reset'` |
| `inputTypes` | `'email' \| 'password' \| 'number' \| 'search' \| 'tel' \| 'url' \| 'text'` |
| `linkTarget` | `'_blank' \| '_self' \| '_parent' \| '_top'` |
| `loaderDotsVariants` | `'flashing' \| 'elastic' \| 'collision' \| 'typing' \| 'growing' \| 'spinning' \| 'jumping'` |

## SCSS-Regeln (absolut verbindlich)

- **Spacing**: immer `spacing($n)` — niemals rohe `px`-Werte für Abstände (`spacing(4)` = 16px)
- **Farben**: immer `$color-*` Variablen — niemals Hex-Werte hardcoden
- **Fonts**: immer `$font-body`, `$font-editorial`, `$font-code` — niemals Font-Namen als String
- **Transitions**: immer `$animation-speed` (0.33s) — niemals feste Werte ohne Variablen
- **Responsive**: immer `@include tablet-up {}`, `@include desktop-up {}` etc.
- **Abstracts sind auto-injiziert** — kein `@import` nötig, alle Variablen/Mixins direkt verfügbar

### Dark Theme in SCSS

```scss
.go-foo {
  background: $color-background;

  // Dark-Theme-Überschreibung
  .go-theme-dark & {
    background: $color-theme-dark-background;
  }
}
```

### Layout-Mixins

```scss
@include flex($flow: row wrap, $justify: center, $align: center, $gap: spacing(2));
@include grid($columns: repeat(3, 1fr), $gap: spacing(4));
@include border($color: $color-primary, $radius: 8px);
@include size(50px); // width: 50px; height: 50px
```

## Icon-System

Icons **immer** über `<go-icon>` rendern — niemals raw SVG inline in Template (außer in Composables wie `replaceWpBtns`).

```vue
<!-- Bootstrap Icons (Iconify) -->
<go-icon name="arrow-right" pack="bi" size="20" />

<!-- Projekt-eigene Icons (aus app/assets/icons/) -->
<go-icon name="my-icon" pack="go" size="24" />

<!-- Mit Farbe -->
<go-icon name="check-circle" pack="bi" size="16" color="#064635" />
```

## Template-Formatierung

- Max. **4 Attribute** in einer Zeile: `<go-foo v-if="x" variant="primary" size="md" @click="fn" />`
- Ab 5 Attributen: **1 Attribut pro Zeile**

```vue
<!-- ✅ Multiline wenn ≥5 Attribute -->
<go-button
  variant="primary"
  size="md"
  :to="link"
  :disabled="isLoading"
  @click="onSubmit"
>
  Absenden
</go-button>
```

## Neue Komponente erstellen — Checkliste

1. Interface `FooProperties` in `app/interfaces/components/misc.interface.ts` anlegen
2. Konstanten in `app/consts/misc.consts.ts` ergänzen (falls neue Enum-Werte nötig)
3. Vue SFC in `app/components/go/foo.vue` anlegen
4. SCSS in `app/assets/scss/components/_foo.scss` anlegen
5. SCSS-Import in `app/assets/scss/main.scss` unter `// import components` hinzufügen
6. Komponente durch Verwendung in einer Page/Test verifizieren
