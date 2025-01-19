<template>
  <div class="go-page-wrapper">
    <div>
      <app-header />

      <go-container class="main-container">
        <nuxt-page @page-loaded="onPageLoaded" />
      </go-container>

      <app-footer />
    </div>

    <go-scroll-to-top />

    <!-- @TODO: Research error handling in nuxt3 before finally implementing -->
    <!-- <app-error /> -->

    <teleport to="body">
      <nuxt-loading-indicator />

      <client-only>
        <app-loading-indicator :is-page-loading="isPageLoading" />
      </client-only>
    </teleport>
  </div>
</template>

<script setup>
// import { useColorMode as useVueUseColorMode } from '@vueuse/core'

const runtimeConfig = useRuntimeConfig().public;
const isDevEnvironment = runtimeConfig.isDev;
const isPageLoading = ref(true);


// const colorMode = useColorMode();
// const { system, store } = colorMode.value

// if (!system || !store) {
//   if (system && !store) {
//     colorMode.value = system.value
//   }

//   if (!system && store) {
//     colorMode.value = store.value
//   }

//   if (!system && !store) {
//     colorMode.value = 'auto'
//   }
// }

// useHead({
//   bodyAttrs: {
//     // class: colorMode.value === 'dark' ? 'go-theme-dark' : 'go-theme-light'
//     class: computed(() => {
//       return `go-theme-${colorMode.value}`
//     }),
//   },
// })

function onPageLoaded() {
  // @DEBUG: log if page has loaded on dev environment
  if (isDevEnvironment) {
    console.log('page has loaded'); // eslint-disable-line no-console
  }

  isPageLoading.value = false;
}
</script>
