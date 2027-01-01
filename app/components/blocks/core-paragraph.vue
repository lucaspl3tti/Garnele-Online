<template>
  <p
    :id="block?.attributes?.anchor ?? undefined"
    :class="cssClass"
    :style="block?.attributes?.style ?? undefined"
    v-html="processedContent"
  />
</template>

<script setup lang="ts">


const props = defineProps<{ block: any }>();

const config = useRuntimeConfig();
const siteUrl: string = config.public.siteUrl as string;

const SKIP_CLASSES = new Set(['wp-element-button', 'btn', 'keyword', 'go-link__link']);

const ARROW_SVG = `<span class="nuxt-icon nuxt-icon--custom bi-icon bi-icon-arrow-right">` +
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"` +
  ` class="icon bi bi-arrow-right" viewBox="0 0 16 16">` +
  `<path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1` +
  ` .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0` +
  ` 0 1 1 8z"/>` +
  `</svg></span>`;

function isExternalHref(href: string): boolean {
  if (!href) {
    return false;
  }

  if (href.startsWith('/') || href.startsWith('#') || href.startsWith('/#')) {
    return false;
  }

  if (href.startsWith('http://localhost')) {
    return false;
  }

  if (siteUrl && href.startsWith(siteUrl)) {
    return false;
  }

  return href.startsWith('http://') || href.startsWith('https://');
}

function processContent(html: string): string {
  if (!html) {
    return '';
  }

  const textOutside = html
    .replace(/<a[^>]*>[\s\S]*?<\/a>/gi, '')
    .replace(/<[^>]+>/g, '')
    .trim();
  const isStandalone = textOutside.length === 0;

  return html.replace(/<a\s([^>]*)>([\s\S]*?)<\/a>/gi, (match, attrs: string, content: string) => {
    const classMatch = attrs.match(/class="([^"]*)"/i);
    const classes = classMatch && classMatch[1] ? classMatch[1].split(/\s+/) : [];
    if (classes.some((cls) => SKIP_CLASSES.has(cls))) {
      return match;
    }

    classes.push('wp-element-link');

    const dataTypeMatch = attrs.match(/data-type="([^"]*)"/i);
    if (dataTypeMatch?.[1] === 'internal') {
      return match;
    }

    const hrefMatch = attrs.match(/href="([^"]*)"/i);
    let href = hrefMatch?.[1] ?? '';
    href = href.replace('/articles/', '/beitraege/');
    const externalAttrs = isExternalHref(href)
      ? 'target="_blank" rel="noopener noreferrer"'
      : '';

    const arrow = isStandalone ? ARROW_SVG : '';
    return `<a class="${classes.join(' ')}" href="${href}" ${externalAttrs}>` +
      `<span class="link__text hover-underline">${content}</span>` +
      `${arrow}</a>`;
  });
}

const cssClass = computed(() => {
  const classes = new Set<string>(['wp-block-paragraph']);
  const cssClassName = props.block?.attributes?.cssClassName;
  const customClass = props.block?.attributes?.className;

  cssClassName?.split(/\s+/).forEach((cls: string) => classes.add(cls));
  customClass?.split(/\s+/).forEach((cls: string) => classes.add(cls));

  return [...classes].join(' ');
});

const processedContent = computed(() => processContent(props.block?.attributes?.content ?? ''));
</script>

<style lang="scss">
.wp-block-paragraph {
  .wp-element-link {
    display: inline-flex;
    align-items: center;
    gap: spacing(1.5);
  }
}
</style>
