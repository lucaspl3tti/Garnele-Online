<template>
  <go-card
    :link="link"
    :link-text="linkText"
    :is-full-link="!!link"
    hide-header
  >
    <template #img>
      <div class="go-card__image-wrapper">
        <img
          class="go-card__image"
          :src="imgSrc"
          :alt="imgAlt"
        />
      </div>
    </template>

    <div v-if="bodyHtml" v-html="bodyHtml" />
  </go-card>
</template>

<script setup lang="ts">
const props = defineProps<{ block: any }>();

const html = computed(() => props.block?.renderedHtml ?? '');

const imgSrc = computed(() => {
  return html.value.match(/<img[^>]+src="([^"]+)"/i)?.[1];
});

const imgAlt = computed(() => {
  return html.value.match(/<img[^>]+alt="([^"]*)"/i)?.[1] ?? '';
});

const link = computed(() => {
  const match = html.value.match(/go-card__full-link[^>]*href="([^"]+)"/i)
    ?? html.value.match(/href="([^"]+)"[^>]*go-card__action/i);
  return match?.[1];
});

const linkText = computed(() => {
  const m = html.value.match(/go-card__action[^>]*>([^<]+)</i);
  return m?.[1]?.trim() || 'Mehr erfahren';
});

const bodyHtml = computed(() => {
  const h = html.value;
  const bodyOpenMatch = h.match(/<div[^>]+class="[^"]*card-body[^"]*"[^>]*>/i);
  if (!bodyOpenMatch || bodyOpenMatch.index === undefined) {
    return undefined;
  }

  const contentStart = bodyOpenMatch.index + bodyOpenMatch[0].length;

  const footerMatch = /<div[^>]+class="[^"]*card-footer[^"]*"/i.exec(h);
  const endMarkerIndex = footerMatch?.index ?? h.lastIndexOf('</article>');

  if (endMarkerIndex <= contentStart) {
    return undefined;
  }

  return h.slice(contentStart, endMarkerIndex).trim().replace(/<\/div>\s*$/i, '').trim()
    || undefined;
});
</script>
