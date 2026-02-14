export default defineNuxtRouteMiddleware(() => {
  if (!import.meta.client) {
    return;
  }

  const runtimeConfig = useRuntimeConfig();

  if (!runtimeConfig) {
    // eslint-disable-next-line no-console
    console.error('No nuxt runtimeConfig found!');
    return;
  }

  const { isDev } = runtimeConfig.public;

  if (!isDev) {
    // eslint-disable-next-line no-console
    console.error('This page is only available in development mode!');
    abortNavigation();
    return navigateTo('/');
  }
});
