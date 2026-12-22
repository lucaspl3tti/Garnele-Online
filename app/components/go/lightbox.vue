<template>
  <teleport to="body">
    <transition name="go-lightbox" appear>
      <div
        class="go-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Bildvorschau"
        @click.self="emit('close')"
      >
        <button
          class="go-lightbox__close"
          type="button"
          aria-label="Schließen"
          @click="emit('close')"
        >
          <go-icon pack="bi" name="x-lg" size="1.5rem" />
        </button>

        <div class="go-lightbox__content">
          <NuxtImg
            v-if="properties.image.src"
            class="go-lightbox__image"
            :src="properties.image.src"
            :alt="properties.image.alt || ''"
          />
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue';
import type { LightboxProperties } from '@/interfaces/components/misc.interface';

const properties = defineProps<LightboxProperties>();
const emit = defineEmits<{ close: [] }>();

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') { emit('close'); }
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown);
  document.body.style.overflow = 'hidden';
});

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown);
  document.body.style.overflow = '';
});
</script>

<style lang="scss" scoped>
.go-lightbox {
  position: fixed;
  inset: 0;
  z-index: $z-model;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba($color: $color-black, $alpha: 85%);
  backdrop-filter: blur(8px);
}

.go-lightbox__content {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 90vw;
  height: 90vh;
}

.go-lightbox__image {
  width: 100%;
  max-width: 100%;
  max-height: 100%;
  border-radius: spacing(2);
  object-fit: contain;
}

.go-lightbox__close {
  position: absolute;
  top: spacing(4);
  right: spacing(4);
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: spacing(1);
  background: rgba($color: $color-white, $alpha: 15%);
  padding: spacing(2);
  color: $color-white;
  cursor: pointer;
  transition: background $animation-speed ease;

  @include hover {
    &:hover {
      background: rgba($color: $color-white, $alpha: 30%);
    }
  }
}

.go-lightbox-enter-active,
.go-lightbox-leave-active {
  transition: opacity $animation-speed ease;
}

.go-lightbox-enter-from,
.go-lightbox-leave-to {
  opacity: 0;
}
</style>
