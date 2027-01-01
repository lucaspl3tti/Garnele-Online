<template>
  <go-button
    :href="fileUrl"
    variant="secondary"
    target="_blank"
    download
  >
    <span class="btn-text">{{ buttonLabel }}</span>
    <go-icon name="file-earmark-arrow-down" pack="bi" size="20" />
  </go-button>
</template>

<script setup lang="ts">
const props = defineProps<{ block: any }>();

const html = computed(() => props.block?.renderedHtml ?? '');

const fileUrl = computed(
  () => html.value.match(/<a[^>]+href="([^"]+)"/i)?.[1] ?? undefined,
);

const buttonLabel = computed(
  () =>
    html.value.match(
      /<a[^>]+class="[^"]*wp-block-file__button[^"]*"[^>]*>([^<]+)<\/a>/i,
    )?.[1]?.trim() ?? 'Download',
);
</script>
