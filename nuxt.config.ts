/**
 * import modules
 */
import { resolve } from 'path';
import filesystem from 'fs';

/**
 * .env data
 */
const { env } = process;
const apiBase = env.API_URL;
const wordpressUrl = env.WORDPRESS_URL;
const graphqlUrl = env.GRAPHQL_URL;
const siteUrl = env.APP_URL;
const environment = env.APP_ENV;
const enableDebug = env.ENABLE_DEBUG;
const enableDarkTheme = env.ENABLE_DARK_THEME;
const devServerPort = env.APP_DEV_SERVER_PORT;
const enableSsr = env.ENABLE_SSR;

/**
 * Config data
 */
const isDev = environment === 'dev';
const isDebugEnabled = enableDebug == '1';
const isDarkModeEnabled = enableDarkTheme == '1';
const isSsrEnabled = enableSsr == '1';

const siteTitle = 'Garnele-Online.de';
const siteDescription = 'Das Online-Magazin für alle Bereiche der Süßwasser Aquaristik mit Fokus auf den Wirbellosen.'; // eslint-disable-line max-len
const siteDefaultLanguage = 'de-DE';
const appColor = '#064635';

/**
 * get nuxt routes
 */
const routesFilepath = __dirname + '/serverMiddleware/nuxtRoutes.txt';
let nuxtRoutes: Array<string> = [];

// check if routes file exists
const routesFileExists = filesystem.existsSync(routesFilepath) ? true : false;

let articleRouteCount = 0;

// count article routes
if (routesFileExists) {
  const foundRoutes = filesystem
    .readFileSync(routesFilepath)
    .toString()
    .split('\n');
  nuxtRoutes = foundRoutes.filter((route: string) => route != '');

  articleRouteCount = [...nuxtRoutes].filter((route: string): boolean => {
    return route.includes('/articles/');
  }).length;
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: isDev },
  debug: isDebugEnabled,
  devServer: {
    host: 'garnele-online-2025.internal.jls',
    port: Number(devServerPort) || 3000,
    https: {
      key: './ssl/localhost-key.pem',
      cert: './ssl/localhost.pem',
    },
  },

  alias: {
    '~': resolve(__dirname, './'),
    '@helper': resolve(__dirname, './app/helpers/helper'),
  },

  // nitro config
  nitro: {
    prerender: {
      crawlLinks: !isSsrEnabled,
      routes: !isSsrEnabled ? [...nuxtRoutes] : undefined,
      ignore: ['/development/**'],
    },
  },

  // vite config
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "sass:map";
            @use "sass:color";
            @use "sass:meta";
            @use "sass:list";
            @use "sass:math";
            @import "@/assets/scss/abstracts/abstracts";
            @import "@/assets/scss/vendor/bootstrap/functions";
          `,
          quietDeps: true,
          silenceDeprecations: [
            'color-functions',
            'global-builtin',
            'import',
            'legacy-js-api',
          ],
        },
      },
    },

    server: {
      watch: {
        ignored: [
          '**/public/**',
          '**/static/**',
          '**/.git/**',
        ],
      },
    },
  },

  // config of the app
  runtimeConfig: {
    // Keys within public, will be also exposed to the client-side
    public: {
      apiBase,
      wordpressUrl,
      graphqlUrl,
      GQL_HOST: graphqlUrl,
      siteUrl,
      isDev,
      isDarkModeEnabled,
      maxArticlesCount: articleRouteCount,
      siteName: siteTitle,
      siteDescription,
      language: siteDefaultLanguage,
      titleSeparator: '-',
    },
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: siteDefaultLanguage },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: siteTitle,
      meta: [
        {
          name: 'description',
          content: siteDescription,
        },
        {
          name: 'msapplication-TileColor',
          content: appColor,
        },
        {
          name: 'theme-color',
          content: appColor,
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
          color: appColor,
        },
      ],
    },

    rootId: 'garnele-online',
  },

  components: {
    dirs: [
      '@/components',
      {
        path: '~/node_modules/@stefanobartoletti/nuxt-social-share/dist/runtime', // eslint-disable-line max-len
        extensions: ['vue'],
        prefix: 'Nuxt',
      },
    ],
  },

  imports: {
    dirs: [ 'composables/**' ],
  },

  css: ['@/assets/scss/main.scss'],

  // modules and module configs
  modules: [
    '@bootstrap-vue-next/nuxt',
    '@nuxtjs/color-mode',
    '@nuxtjs/device',
    '@nuxt/eslint',
    '@nuxt/icon',
    '@nuxtjs/seo',
    '@nuxtjs/stylelint-module',
    '@stefanobartoletti/nuxt-social-share',
    '@vueuse/nuxt',
    'nuxt-graphql-client',
    'nuxt-icons',
    'nuxt-typed-router',
  ],

  bootstrapVueNext: {
    composables: {
      useColorMode: false,
      all: true,
    },
  },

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

  device: {},

  eslint: {},

  site: {
    indexable: !isDev,
    url: siteUrl,
    name: 'Garnele-Online.de',
    description: siteDescription,
    defaultLocale: siteDefaultLanguage,
  },

  socialShare: {
    baseUrl: siteUrl,
    styled: false,
  },

  stylelint: {
    failOnError: false,
  },
});
