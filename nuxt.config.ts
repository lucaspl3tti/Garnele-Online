/**
 * import plugins
 */
import svgLoader from 'vite-svg-loader'

/**
 * require modules
 */
const filesystem = require('fs')

/**
 * get nuxt routes
 */
const routesFilepath = __dirname + '/serverMiddleware/nuxtRoutes.txt'
let nuxtRoutes: Array<string> = []

// check if routes file exists
const routesFileExists = filesystem.existsSync(routesFilepath) ? true : false

if (routesFileExists) {
  const foundRoutes = filesystem.readFileSync(routesFilepath).toString().split('\n')
  nuxtRoutes = foundRoutes.filter((route: String) => route != '')
}

/**
 * .env data
 */
const { env } = process
const apiBase = env.API_URL
const siteUrl = env.APP_URL
const enableDevTools = env.ENABLE_DEV_TOOLS

/**
 * Define garnele-online project nuxt config and settings
 *
 * https://nuxt.com/docs/getting-started/configuration
 * https://nuxt.com/docs/api/configuration/nuxt-config
 */
export default defineNuxtConfig({
  ssr: false,

  nitro: {
    prerender: {
      routes: [ ...nuxtRoutes ],
    },
  },

  runtimeConfig: {
    // Keys within public, will be also exposed to the client-side
    public: {
      apiBase,
      siteUrl,
      siteName: 'Garnele-Online.de',
      siteDescription:
        'Das Online-Magazin für alle Bereiche der Süßwasser Aquaristik mit Fokus auf den Wirbellosen.',
      language: 'de-DE',
      titleSeparator: '-',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'de' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'Garnele-Online.de',
      meta: [
        {
          name: 'description',
          content:
            'Das Online-Magazin für alle Bereiche der Süßwasser Aquaristik mit Fokus auf den Wirbellosen.',
        },
        {
          name: 'msapplication-TileColor',
          content: '#064635',
        },
        {
          name: 'theme-color',
          content: '#064635',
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

    rootId: 'nuxt-app',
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

  modules: ['bootstrap-vue-next/nuxt', 'nuxt-icon', '@nuxt/image-edge'],

  css: ['bootstrap/dist/css/bootstrap.css', '~/assets/scss/main.scss'],

  devtools: enableDevTools,

  extends: ['nuxt-seo-kit'],
})
