<template>
  <div :class="['wp-core-image', { 'wp-core-image--has-margin': !hasNoMargin }]">
    <template v-if="imgUrl">
      <NuxtImg
        v-if="noLightbox"
        :src="imgUrl"
        :alt="block?.attributes?.alt ?? ''"
        :width="imgWidth ?? void 0"
        :height="imgHeight ?? void 0"
        :fit="block?.attributes?.scale ?? void 0"
        :class="classes"
      />
      <template v-else>
        <button
          class="wp-core-image__trigger"
          type="button"
          :aria-label="`Bild vergrößern: ${block?.attributes?.alt || 'Bild'}`"
          @click="isLightboxOpen = true"
        >
          <NuxtImg
            :src="imgUrl"
            :alt="block?.attributes?.alt ?? ''"
            :width="imgWidth ?? void 0"
            :height="imgHeight ?? void 0"
            :fit="block?.attributes?.scale ?? void 0"
            :class="classes"
          />

          <div class="wp-core-image__overlay">
            <span class="wp-core-image__zoom-icon">
              <go-icon pack="bi" name="arrows-fullscreen" size="2rem" />
            </span>
          </div>
        </button>

        <go-lightbox
          v-if="isLightboxOpen"
          :image="{ src: imgUrl, alt: block?.attributes?.alt ?? '' }"
          @close="isLightboxOpen = false"
        />
      </template>
    </template>

    <div
      v-if="!imgUrl"
      v-sanitize-html="block?.renderedHtml"
      :class="classes"
    />
  </div>
</template>

<script setup>
const props = defineProps({
  block: { type: null, required: true },
  classes: {
    type: Array,
    default: () => [],
  },
  hasNoMargin: {
    type: Boolean,
    default: false,
  },
  noLightbox: {
    type: Boolean,
    default: false,
  },
});

const imgUrl = props.block?.attributes?.url;
const isLightboxOpen = ref(false);

function parseImgAttr(html, attr) {
  if (!html) { return undefined; }
  const m = html.match(new RegExp(`<img[^>]+\\b${attr}="(\\d+)"`));
  return m ? Number(m[1]) : undefined;
}

function parseDimFromUrl(url) {
  if (!url) { return { width: undefined, height: undefined }; }
  const m = url.match(/-(\d+)x(\d+)(?:\.\w+)?(?:[?#].*)?$/);
  return m
    ? { width: Number(m[1]), height: Number(m[2]) }
    : { width: undefined, height: undefined };
}

const urlDims = parseDimFromUrl(props.block?.attributes?.url);

const imgWidth = props.block?.attributes?.width
  ?? parseImgAttr(props.block?.renderedHtml, 'width')
  ?? urlDims.width;
const imgHeight = props.block?.attributes?.height
  ?? parseImgAttr(props.block?.renderedHtml, 'height')
  ?? urlDims.height;
</script>

<style scoped lang="scss">
.wp-core-image {
  &--has-margin {
    margin-top: 16px;
    margin-bottom: 16px;
  }

  &__trigger {
    position: relative;
    display: inline-block;
    max-width: 100%;
    border: none;
    background: none;
    padding: 0;
    font-size: 0;
    line-height: 0;
    vertical-align: top;
    cursor: zoom-in;
  }

  &__overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    transition: background $animation-speed ease;
  }

  &__zoom-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    color: $color-white;
    transition: opacity $animation-speed ease;
  }

  @include hover {
    &__trigger:hover &__overlay {
      background: rgba($color-black, 0.5);
    }

    &__trigger:hover &__zoom-icon {
      opacity: 1;
    }
  }
}
</style>
