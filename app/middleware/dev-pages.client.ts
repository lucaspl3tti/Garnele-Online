export default defineNuxtRouteMiddleware(() => {
  const runtimeConfig = useRuntimeConfig();

  if (!runtimeConfig) {
    console.error('No nuxt runtimeConfig found!');
    return;
  }

  const { isDev } = runtimeConfig.public;

  if (!isDev) {
    throw createError({ status: 404 });
  }
});
