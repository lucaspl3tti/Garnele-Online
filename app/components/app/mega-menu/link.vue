<template>
  <go-link
    class="nav-menu__link"
    :title="title"
    theme="light"
    :to="target"
    @click="onClickNavLink"
  >
    {{ title }}

    <template #append>
      <go-icon name="arrow-right" pack="bi" size="20" />
    </template>
  </go-link>
</template>

<script setup lang="ts">
import type { MegaMenuLink } from '@/interfaces/app/general.interface';

const properties = withDefaults(defineProps<MegaMenuLink>(), {
  target: undefined,
  title: undefined,
});

/* eslint-disable max-len */
checkComponentPropertyValidity(properties.target, 'target', 'app-mgea-menu-link', true);
checkComponentPropertyValidity(properties.title, 'title', 'app-mgea-menu-link', true);
/* eslint-enable max-len */

const emit = defineEmits(['link-click']);

function onClickNavLink(): void {
  emit('link-click');
}
</script>

<style lang="scss" scoped>
.nav-menu__link {
    &--toggle {
    cursor: pointer;

    .icon,
    .bi {
      transform: rotate(0);
      transition: transform 0.4s;
    }

    &.toggled {
      .icon,
      .bi {
        transform: rotate(180deg);
      }
    }
  }
}
</style>
