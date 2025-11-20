<template>
  <div class="go-page-wrapper">
    <div>
      <app-header />

      <go-container class="main-container">
        <slot />
      </go-container>

      <app-footer />
    </div>

    <go-scroll-to-top />

    <teleport to="body">
      <nuxt-loading-indicator />

      <client-only>
        <!-- <app-loading-indicator :is-page-loading="isPageLoading" /> -->
      </client-only>

      <div class="notification-container position-fixed p-3 bottom-0 start-0">
        <go-toast
          v-model="showNotification"
          variant="primary"
          title="Fehler!"
        >
          <p>Ein Fehler ist aufgetreten. Bitte lade die Seite neu!</p>
        </go-toast>
      </div>
    </teleport>
  </div>
</template>

<script setup lang="ts">
// import { useColorMode as useVueUseColorMode } from '@vueuse/core'

const runtimeConfig = useRuntimeConfig().public;
const isDevEnvironment = runtimeConfig.isDev;
const isPageLoading = ref(true);
const showNotification = ref(false);

// function onPageLoaded() {
//   // @DEBUG: log if page has loaded on dev environment
//   if (isDevEnvironment) {
//     console.log('page has loaded'); // eslint-disable-line no-console
//   }

//   isPageLoading.value = false;
// }
</script>
