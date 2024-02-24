/**
 * import plugins
 */
import svgLoader from 'vite-svg-loader'

/**
 * import modules
 */
import fs from 'fs'
const filesystem = fs

/**
 * get nuxt routes
 */
const routesFilepath = __dirname + '/serverMiddleware/nuxtRoutes.txt'
let nuxtRoutes: Array<string> = []

// check if routes file exists
const routesFileExists = filesystem.existsSync(routesFilepath) ? true : false

let articleRouteCount = 0

if (routesFileExists) {
  const foundRoutes = filesystem
    .readFileSync(routesFilepath)
    .toString()
    .split('\n')
  nuxtRoutes = foundRoutes.filter((route: string) => route != '')

  articleRouteCount = [...nuxtRoutes].filter((route: string): boolean => {
    return route.includes('/articles/')
  }).length
}

/**
 * .env data
 */
const { env } = process
const apiBase = env.API_URL
const graphqlUrl = env.GRAPHQL_URL
const siteUrl = env.APP_URL
const environment = env.APP_ENV
const enableDebug = env.ENABLE_DEBUG
const enableDarkTheme = env.ENABLE_DARK_THEME
const enableLinkChecker = env.ENABLE_LINK_CHECKER

/**
 * Config data
 */
const isDev = environment === 'dev'
const isDebugEnabled = enableDebug == '1'
const isDarkModeEnabled = enableDarkTheme == '1'
const isLinkCheckerEnabled = enableLinkChecker == '1'

/**
 * Define garnele-online project nuxt config and settings
 *
 * https://nuxt.com/docs/getting-started/configuration
 * https://nuxt.com/docs/api/configuration/nuxt-config
 */
export default defineNuxtConfig({
  linkChecker: {
    enabled: isLinkCheckerEnabled,
    failOnError: false,
    skipInspections: ['trailing-slash'],
    showLiveInspections: false,
  },

  devtools: {
    enabled: isDev,
  },

  debug: isDebugEnabled,

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [...nuxtRoutes],
      ignore: ['/development/**'],
    },
  },

  runtimeConfig: {
    // Keys within public, will be also exposed to the client-side
    public: {
      apiBase,
      graphqlUrl,
      siteUrl,
      isDev,
      isDarkModeEnabled,
      maxArticlesCount: articleRouteCount,
      siteName: 'Garnele-Online.de',
      siteDescription:
        'Das Online-Magazin für alle Bereiche der Süßwasser Aquaristik mit Fokus auf den Wirbellosen.', // eslint-disable-line
      language: 'de-DE',
      titleSeparator: '-',
    },
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'de' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'Garnele-Online.de',
      meta: [
        {
          name: 'description',
          content:
            'Das Online-Magazin für alle Bereiche der Süßwasser Aquaristik mit Fokus auf den Wirbellosen.', // eslint-disable-line
        },
        {
          name: 'msapplication-TileColor',
          content: '#064635',
        },
        {
          name: 'theme-color',
          content: '#064635',
        },
        {
          property: 'og:image',
          content: '/garnele-online-banner.webp',
        },
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32',
          href: '/favicon-32x32.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '16x16',
          href: '/favicon-16x16.png',
        },
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/apple-touch-icon.png',
        },
        {
          rel: 'manifest',
          href: '/site.webmanifest',
        },
        {
          rel: 'mask-icon',
          href: '/safari-pinned-tab.svg',
          color: '#064635',
        },
      ],
    },

    rootId: 'garnele-online',
  },

  site: {
    indexable: !isDev,
    url: siteUrl,
    name: 'Garnele-Online.de',
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@import "~/assets/scss/abstracts/variables.scss";',
        },
      },
    },

    plugins: [svgLoader()],
  },

  modules: [
    'bootstrap-vue-next/nuxt',
    'nuxt-icon',
    'nuxt-icons',
    'nuxt-link-checker',
    '@nuxtjs/color-mode',
    '@nuxtjs/device',
    '@nuxt/devtools',
    '@nuxtjs/eslint-module',
    '@stefanobartoletti/nuxt-social-share',
    '@vueuse/nuxt',
  ],

  css: ['bootstrap/dist/css/bootstrap.css', '~/assets/scss/main.scss'],

  // isDarkModeEnabled
  colorMode: {
    // default value of $colorMode.preference
    preference: isDarkModeEnabled ? 'system' : 'light',

    // fallback value if not system preference found
    fallback: 'light',

    // other config options
    classPrefix: 'go-theme-',
    classSuffix: '',
    storageKey: 'nuxt-color-mode',
  },

  device: {
    refreshOnResize: true,
  },

  eslint: {
    lintOnStart: false,
  },

  extends: ['nuxt-seo-kit'],
})
