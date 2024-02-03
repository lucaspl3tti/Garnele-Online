<template>
  <client-only>
    <div :class="['scroll-to-top', scrolled ? 'show' : '']" @click="onClickScrollToTop">
      <go-icon name="arrow-up" pack="bi" size="32" />
    </div>
  </client-only>
</template>

<script setup>
const scrolled = ref(false);

onMounted(() => {
  showButton();
});

function showButton() {
  window.addEventListener('scroll', () => {
    scrolled.value = scrollY > 400 ? true : false;
  });
}

function onClickScrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}
</script>

<style lang="scss" scoped>
.scroll-to-top {
  position: fixed;
  right: 20px;
  bottom: 30px;
  z-index: $z-fixed - 10;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 50px;
  height: 50px;
  background-color: $color-secondary;
  border-radius: 50%;
  color: $color-white;
  // box-shadow: 0 2px 15px rgba($color: #000000, $alpha: 0.4);
  transform: scale(1) translateY(200px);
  will-change: transform;
  transition: transform .33s;

  &.show {
    transform: scale(1) translateY(0);
  }
}

@include tablet-up {
  .scroll-to-top {
    bottom: 20px;

    &.show {
      &:hover {
        background-color: $color-secondary-700;
        box-shadow: 0 0 0 24px transparent;
        cursor: pointer;
        animation: pulse 1s;
        transform: scale(1.2) translateY(0);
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
