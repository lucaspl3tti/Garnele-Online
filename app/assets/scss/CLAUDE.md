# SCSS — Architektur und Authoring-Konventionen

## Abstracts sind auto-injiziert — niemals manuell importieren

Die Vite-Konfiguration (`nuxt.config.ts`) injiziert alle Abstracts automatisch in jede SCSS-Datei:

```typescript
additionalData: `
  @use "sass:map";
  @use "sass:color";
  @import "@/assets/scss/abstracts/abstracts";
  @import "@/assets/scss/vendor/bootstrap/functions";
`
```

**Alle Variablen und Mixins aus `abstracts/` sind überall direkt verfügbar** — kein `@import` schreiben.

## Verzeichnis-Struktur

```
assets/scss/
  abstracts/                  Auto-injiziert überall
    variables/
      _colors.scss            Alle Farbvariablen ($color-*)
      _general.scss           Breakpoints, Z-Indexes, $animation-speed
      _typography.scss        Font-Variablen, Font-Größen, Font-Gewichte
    mixins/
      _layout.scss            spacing(), flex(), grid(), border(), size()
      _responsive.scss        Alle Media-Query-Mixins
      _helpers.scss           hover, light-mode, dark-mode, truncate-multiline
  base/                       Globale Basis-Styles (Resets, Fonts, Typografie)
  components/                 Standalone-Komponenten-Styles (_button.scss, _card.scss, etc.)
  themes/                     Dark-Theme-Überschreibungen (_dark.scss)
  vendor/                     Bootstrap-5-Anpassungen
  wordpress/                  WordPress-Block-Styles (wp-block-*, wp-element-*)
  main.scss                   Entry-Point — importiert alle anderen Dateien
```

## Spacing-System

`spacing($n)` = `4px × n`

```scss
// Häufige Werte
spacing(1)   // 4px
spacing(2)   // 8px
spacing(3)   // 12px
spacing(4)   // 16px
spacing(5)   // 20px
spacing(6)   // 24px
spacing(8)   // 32px
spacing(10)  // 40px
spacing(12)  // 48px

// Verwendung
.foo {
  padding: spacing(4) spacing(6);   // 16px 24px
  gap: spacing(3);                   // 12px
  margin-bottom: spacing(8);         // 32px
}
```

**Niemals rohe `px`-Werte für Layout-Abstände** — immer `spacing()`.

## Farb-System

Wichtigste Variablen:

```scss
// Brand-Farben
$color-primary:      #064635;  // Dunkelgrün — Hauptfarbe
$color-secondary:    #8e6d33;  // Gold/Braun — Akzentfarbe
$color-background:   #f5f1e8;  // Warmes Crème — Seitenhintergrund
$color-white:        #f8f7fd;
$color-black:        #0f0f0f;

// Primary-Varianten (heller → dunkler)
$color-primary-400:  #519259;
$color-primary-500:  #3f7345;
$color-primary-700:  #267345;
$color-primary-800:  #1A4D2E;
$color-primary-900:  #064635;  // = $color-primary
$color-primary-dark: #04271e;

// Secondary-Varianten
$color-secondary-100: #f6efd9;
$color-secondary-500: #BF9742;
$color-secondary-700: #61481C;
$color-secondary-800: #403013;

// Grau-Skala (050 = hell, 900 = dunkel)
$color-gray-050, $color-gray-100, $color-gray-200, $color-gray-300
$color-gray-400, $color-gray-500, $color-gray-600, $color-gray-700
$color-gray-800, $color-gray-900

// Dark-Theme-Varianten
$color-theme-dark-background: #071815;
$color-theme-dark-primary:    #05372a;

// Funktionale Farben
$color-success: #75b798;  $color-success-dark: #198754;
$color-error: #dc3545;    $color-danger: $color-error;
$color-warning: #ffc107;  $color-info: #0dcaf0;
```

**Niemals Hex-Werte hardcoden** — immer `$color-*` Variablen verwenden.

## Typografie-Variablen

```scss
// Font-Familien
$font-body:      'Manrope', sans-serif;     // Fließtext, UI-Elemente
$font-editorial: 'Newsreader', serif;       // Überschriften, Artikel-Titel
$font-code:      'FiraCode', monospace;     // Labels, Meta-Infos, Code

// Desktop-Schriftgrößen
$font-size-h1: 62px;  $font-size-h2: 48px;  $font-size-h3: 32px;
$font-size-h4: 26px;  $font-size-h5: 22px;  $font-size-h6: 20px;
$font-size-normal: 20px;  $font-size-small: 18px;  $font-size-smaller: 14px;

// Mobile-Schriftgrößen
$font-size-h1-mobile: 36px;  $font-size-h2-mobile: 32px;
$font-size-normal-mobile: 16px;

// Font-Gewichte
$font-weight-extra-light: 200;  $font-weight-light: 300;
$font-weight-normal: 400;       $font-weight-medium: 500;
$font-weight-semi-bold: 600;    $font-weight-bold: 700;
$font-weight-extra-bold: 800;

// Animation
$animation-speed: 0.33s;
```

## Responsive Mixins (Breakpoints)

| Breakpoint | Pixel |
|---|---|
| sm | 576px |
| md | 768px |
| lg | 992px |
| xl | 1200px |
| xxl | 1400px |
| 3xl | 1600px |
| 4xl | 2000px |
| 4k | 2400px |

```scss
@include phone-only { }              // < 576px
@include tablet-up { }               // ≥ 768px
@include tablet-down { }             // < 768px
@include tablet-only { }             // 768–992px
@include tablet-portrait-up { }      // ≥ 992px
@include desktop-up { }              // ≥ 1200px
@include desktop-down { }            // < 1200px
@include desktop-medium-up { }       // ≥ 1400px
@include desktop-large-up { }        // ≥ 1600px
```

**Niemals** `@media (min-width: 768px)` schreiben — immer Mixins verwenden.

## Layout-Mixins

```scss
// Flexbox
@include flex(
  $flow: row wrap,        // flex-flow (default: row wrap)
  $justify: center,       // justify-content
  $align: center,         // align-items
  $gap: spacing(4),       // gap
  $inline: false          // display: inline-flex
);

// Grid
@include grid(
  $columns: repeat(3, 1fr),  // grid-template-columns
  $rows: null,                // grid-template-rows
  $gap: spacing(4),           // gap
  $inline: false
);

// Border
@include border(
  $width: 1px,
  $style: solid,
  $color: $color-primary,
  $radius: 8px
);

// Größe
@include size(50px);           // width: 50px; height: 50px
@include size(200px, 100px);   // width: 200px; height: 100px

// Padding/Margin
@include paddingX(spacing(4));           // padding-left + padding-right
@include paddingY(spacing(2), spacing(4)); // padding-top, padding-bottom
@include marginX(spacing(4));
@include marginY(spacing(2));
```

## Dark Theme

`@nuxtjs/color-mode` setzt die Klasse `go-theme-dark` auf `<html>`.

```scss
.my-component {
  background: $color-background;
  color: $color-black;

  // Dark-Theme-Überschreibung
  .go-theme-dark & {
    background: $color-theme-dark-background;
    color: $color-white;
  }
}
```

**Nicht** `@media (prefers-color-scheme: dark)` verwenden — nur die `go-theme-dark`-Klasse.

## WordPress-Block-Styles

Styles für WordPress-Gutenberg-Blöcke (`.wp-block-*`, `.wp-element-*`) gehören **ausschließlich** in `assets/scss/wordpress/`. Niemals in App-Styles oder Komponenten-SCSS.

```
wordpress/
  _wordpress.scss            Entry-Point
  abstracts/_colors.scss     WP-spezifische Farben
  base/_layout.scss          Basis-Block-Layout
  base/_typography.scss      Basis-Block-Typografie
  components/blocks/         Block-spezifische Styles
    _wp-block-gallery.scss
    _wp-block-image.scss
    _wp-block-media-text.scss
    _wp-block-paragraph.scss
    _wp-block-table.scss
  components/
    _wp-element-button.scss
    _wp-element-caption.scss
    _media.scss
```

## Neue Komponenten-Styles hinzufügen

1. `app/assets/scss/components/_my-component.scss` erstellen
2. In `app/assets/scss/main.scss` unter `// import components` importieren:

```scss
@import '@/assets/scss/components/my-component';
```

## Helper-Mixins

```scss
@include hover { ... }              // @media (hover: hover) — Hover-Events prüfen
@include light-mode { ... }         // .light Klassen-Kontext
@include dark-mode { ... }          // .dark Klassen-Kontext
@include media-print { ... }        // @media print
@include truncate-multiline(1.4em, 3, $color-background); // Mehrzeiliges Truncate
