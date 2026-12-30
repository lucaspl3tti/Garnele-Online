<template>
  <div class="go-gallery">
    <go-slider
      :items="sliderItems"
      :per-page="perPage"
      :per-page-tablet="perPageTablet"
      :per-page-mobile="perPageMobile"
      aria-label-slider="Bildergalerie"
      pagination-below
      draggable
      gap="1rem"
    >
      <template #slider-item-content="{ index }">
        <div class="gallery-item" @click="openLightbox(index)">
          <core-image
            :block="imageBlocks[index]"
            :classes="['img-fluid', 'rounded-lg']"
            has-no-margin
            no-lightbox
          />
          <div class="gallery-item__overlay">
            <span class="gallery-item__zoom-icon">
              <go-icon pack="bi" name="arrows-fullscreen" size="2rem" />
            </span>
          </div>
        </div>
      </template>
    </go-slider>

    <go-lightbox
      v-if="lightboxOpen"
      :image="sliderItems[lightboxIndex].image"
      @close="lightboxOpen = false"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const properties = defineProps({
  block: { type: null, required: true },
});

const imageBlocks = computed(() => {
  if (!properties.block?.innerBlocks) {
    return [];
  }

  return properties.block.innerBlocks.filter(
    (block) => block !== null && block.name === 'core/image',
  );
});

const sliderItems = computed(() =>
  imageBlocks.value.map((block) => ({
    image: {
      src: block.attributes?.url ?? '',
      alt: block.attributes?.alt ?? '',
    },
  })),
);

const columns = computed(() => properties.block?.attributes?.columns ?? 4);
const perPage = computed(() => columns.value);
const perPageTablet = computed(() => Math.min(2, columns.value));
const perPageMobile = computed(() => Math.min(1, columns.value));

const lightboxOpen = ref(false);
const lightboxIndex = ref(0);

function openLightbox(index) {
  lightboxIndex.value = index;
  lightboxOpen.value = true;
}
</script>

<style lang="scss" scoped>
.go-gallery {
  margin-top: spacing(4);
  margin-bottom: spacing(4);

  @include tablet-up {
    margin-top: spacing(8);
    margin-bottom: spacing(8);
  }
}

.gallery-item {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: spacing(2);
  overflow: hidden;
  cursor: pointer;

  :deep(> div) {
    height: 100%;
    font-size: 0;
    line-height: 0;
  }

  :deep(img) {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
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
    &:hover .gallery-item__overlay {
      background: rgba($color: $color-black, $alpha: 50%);
    }

    &:hover .gallery-item__zoom-icon {
      opacity: 1;
    }
  }
}
</style>
