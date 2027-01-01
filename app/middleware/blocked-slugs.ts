const BLOCKED_SLUGS = ['sample-page'];

export default defineNuxtRouteMiddleware((to) => {
  const { public: { isDev } } = useRuntimeConfig();
  const slug = to.params.slug as string;

  if (!isDev && BLOCKED_SLUGS.includes(slug)) {
    throw createError({ status: 404, statusText: 'Page not Found' });
  }
});
