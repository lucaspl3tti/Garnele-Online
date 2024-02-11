<template>
  <div>
    <div>
      <app-mega-menu />

      <b-container class="main-container">
        <!-- <slot /> -->
        <nuxt-page @page-loaded="onPageLoaded" />
      </b-container>

      <app-footer />
    </div>

    <go-scroll-to-top />

    <!-- @TODO: Research error handling in nuxt3 before finally implementing -->
    <!-- <app-error /> -->

    <client-only>
      <teleport to="body">
        <app-loading-indicator :is-page-loading="isPageLoading" />
      </teleport>
    </client-only>
  </div>
</template>

<script setup>
const runtimeConfig = useRuntimeConfig().public
const isDevEnvironment = runtimeConfig.isDev
const isPageLoading = ref(true)

function onPageLoaded() {
  // @DEBUG: log if page has loaded on dev environment
  if (isDevEnvironment) {
    console.log('page has loaded')
  }

  isPageLoading.value = false
}
</script>
