<template>
  <nuxt-error-boundary @error="onCapturedError">
    <template #error="{ error }">
      <teleport to="body">
        <div class="notification-container position-fixed p-3 bottom-0 start-0">
          <go-toast
            v-model="showBugNotification"
            variant="danger"
            title="Fehler!"
          >
            <p>Ein Fehler ist aufgetreten. Bitte lade die Seite neu!</p>

            <p v-if="isDevEnvironment">
              Fehler: {{ error }}
            </p>
          </go-toast>
        </div>
      </teleport>
    </template>
  </nuxt-error-boundary>
</template>

<script setup lang="ts">
const runtimeConfig = useRuntimeConfig().public;
const isDevEnvironment = runtimeConfig.isDev;
const showBugNotification = ref(false);

function onCapturedError(error: any) {
  // @DEBUG: log captured error
  console.log('captured error', error); // eslint-disable-line no-console
  showBugNotification.value = true;
}
</script>
