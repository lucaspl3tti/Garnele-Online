<template>
  <div class="go-page-wrapper">
    <a href="#main-content" class="skip-link">Zum Inhalt springen</a>

    <div>
      <app-header />

      <go-container id="main-content" class="main-container">
        <slot />
      </go-container>

      <app-footer />
    </div>

    <go-scroll-to-top />

    <teleport to="body">
      <nuxt-loading-indicator />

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
const showNotification = ref(false);
</script>
