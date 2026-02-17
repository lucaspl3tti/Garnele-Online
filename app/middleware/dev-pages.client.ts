export default defineNuxtRouteMiddleware(() => {
  if (!import.meta.client) {
    return;
  }

  const runtimeConfig = useRuntimeConfig();

  if (!runtimeConfig) {
    console.error('No nuxt runtimeConfig found!');
    return;
  }

  const { isDev } = runtimeConfig.public;

  if (!isDev) {
    console.error('This page is only available in development mode!');
    abortNavigation();
    return navigateTo('/');
  }
});
