<template>
  <nuxt-error-boundary @error="onCapturedError">
    <template #error="{ error }">
      <teleport to="body">
        <div class="notification-container position-fixed p-3 bottom-0 start-0">
          <b-toast
            v-model="showBugNotification"
            variant="danger"
            title="Fehler!"
          >
            <p>Ein Fehler ist aufgetreten. Bitte lade die Seite neu!</p>

            <p v-if="isDevEnvironment">
              Fehler: {{ error }}
            </p>
          </b-toast>
        </div>
      </teleport>
    </template>
  </nuxt-error-boundary>
</template>

<script setup>
const runtimeConfig = useRuntimeConfig().public
const isDevEnvironment = runtimeConfig.isDev
const showBugNotification = ref(false)

function onCapturedError(error) {
  // @DEBUG: log captured error
  console.log('captured error', error) // eslint-disable-line
  showBugNotification.value = true
}
</script>
