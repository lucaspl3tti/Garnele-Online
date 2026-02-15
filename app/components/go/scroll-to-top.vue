<template>
  <go-button
    :class="['scroll-to-top', scrolled ? 'show' : '']"
    aria-label="Gehe zum Seitenanfang"
    variant="secondary"
    is-icon-btn
    @click="onClickScrollToTop"
  >
    <go-icon name="arrow-up" pack="bi" size="32" has-no-margin />
  </go-button>
</template>

<script setup lang="ts">
import { Dom } from '@/helpers/helper/dom.helper';

const scrolled = ref(false);

onMounted(() => {
  showButton();
});

function showButton(): void {
  Dom.listenTo(window, 'scroll', () => {
    scrolled.value = scrollY > 400 ? true : false;
  });
}

function onClickScrollToTop(): void {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
}
</script>

<style lang="scss">
.scroll-to-top {
  @include absolute-position(
    fixed,
    $top: auto,
    $left: auto,
    $right: 20px,
    $bottom: 30px,
    $zIndex: $z-fixed - 10,
  );
  transform: scale(1) translateY(200px);
  transition:
    color $animation-speed,
    background-color $animation-speed,
    border-color $animation-speed,
    transform $animation-speed !important;
  will-change: transform;

  &.show {
    display: inline-flex !important;
    transform: scale(1) translateY(0);
  }
}

@include tablet-up {
  .scroll-to-top {
    bottom: 20px;

    &.show {
      &:hover {
        box-shadow: 0 0 0 24px transparent;
        cursor: pointer;
        transform: scale(1.2) translateY(0);
        animation: pulse 1s;
      }
    }
  }
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 $color-secondary-700;
  }
}
</style>
