export default defineNuxtRouteMiddleware((routeLocation) => {
  if (!import.meta.client) {
    return;
  }

  let legalRoute: string = '';

  if (routeLocation.path === '/legal' || routeLocation.path === '/privacy') {
    if (routeLocation.path === '/legal') {
      legalRoute = '/impressum';
    } else if (routeLocation.path === '/privacy') {
      legalRoute = '/datenschutz';
    }

    abortNavigation();
    return navigateTo(legalRoute);
  }
});
