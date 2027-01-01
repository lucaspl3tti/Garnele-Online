<template>
  <go-button
    :to="isExternal ? undefined : processedUrl"
    :href="isExternal ? processedUrl : undefined"
    :variant="variant"
    :target="block?.attributes?.linkTarget ?? undefined"
  >
    <span class="btn-text">{{ buttonText }}</span>
    <go-icon name="arrow-right" pack="bi" size="20" />
  </go-button>
</template>

<script setup lang="ts">
const props = defineProps<{ block: any }>();

const config = useRuntimeConfig();
const siteUrl: string = config.public.siteUrl as string;
const isServerFetch = !import.meta.client;

const processedUrl = computed(() => {
  const url: string = props.block?.attributes?.url ?? '';
  return url.replace('/articles/', '/beitraege/');
});

const isExternal = computed(() => {
  const url = processedUrl.value;
  if (!url || url.startsWith('/') || url.startsWith('#')) {
    return false;
  }

  if (siteUrl && url.startsWith(siteUrl)) {
    return false;
  }

  return url.startsWith('http://') || url.startsWith('https://');
});

const variant = computed(() => {
  const className: string = props.block?.attributes?.className ?? '';
  return className.split(/\s+/).includes('is-style-outline') ? 'secondary' : 'primary';
});

const buttonText = computed(() => {
  const raw: string = props.block?.attributes?.text ?? '';
  return isServerFetch ? removeHtmlTags(raw) : decodeEntities(raw);
});
</script>
