import svgLoader from 'vite-svg-loader'

// https://v3.nuxtjs.org/api/configuration/nuxt.config
export default defineNuxtConfig({
  ssr: false,

  nitro: {
    prerender: {
      routes: [
        '/magazin-download-2',
        '/procambarus',
        '/cambarellus',
        '/wasser',
        '/licht',
        '/literatur',
        '/baerblinge',
        '/salmler',
        '/zwergbunt-barsche',
        '/sonstige-aquaristik',
        '/legal',
        '/fischarten',
        '/garnelenarten',
        '/krebsarten',
        '/weitere-infos',
        '/technik',
        '/magazin-download',
        '/home',
        '/privacy',
        '/macrobrachium-brasiliense',
        '/articles/macrobrachium-brasiliense',
        '/tierarzneimittelgesetz',
        '/articles/tierarzneimittelgesetz',
        '/red-fancy-tiger',
        '/articles/red-fancy-tiger',
        '/euryrhynchus-amazoniensis',
        '/articles/euryrhynchus-amazoniensis',
        '/macrobrachium-rosenbergii',
        '/articles/macrobrachium-rosenbergii',
        '/golden-dragon',
        '/articles/golden-dragon',
        '/procambarus-virginalis',
        '/articles/procambarus-virginalis',
        '/licht-begriffe',
        '/articles/licht-begriffe',
        '/caridina',
        '/articles/caridina',
        '/ph-wert',
        '/articles/ph-wert',
        '/crystal-red',
        '/articles/crystal-red',
        '/kosten-aquarien',
        '/articles/kosten-aquarien',
        '/kosten-300l-aquarium',
        '/articles/kosten-300l-aquarium',
        '/kohlendioxid',
        '/articles/kohlendioxid',
        '/karbonathaerte',
        '/articles/karbonathaerte',
        '/kosten-54liter-komplettset',
        '/articles/kosten-54liter-komplettset',
        '/corydoras-sp-goldstripe',
        '/articles/corydoras-sp-goldstripe',
        '/gesamthaerte',
        '/articles/gesamthaerte',
        '/besuch-bei-george-morzinek',
        '/articles/besuch-bei-george-morzinek',
        '/red-fire',
        '/articles/red-fire',
        '/neues-januar-2023',
        '/articles/neues-januar-2023',
        '/neocaridina',
        '/articles/neocaridina',
        '/foren-infoseiten',
        '/articles/foren-infoseiten',
        '/microdevario-kubotai',
        '/articles/microdevario-kubotai',
        '/apistogramma-macmasteri',
        '/articles/apistogramma-macmasteri',
        '/procambarus-clarkii',
        '/articles/procambarus-clarkii',
        '/namenschaos',
        '/articles/namenschaos',
        '/youtube',
        '/articles/youtube',
        '/garnele-online-wieder-aktiv',
        '/articles/garnele-online-wieder-aktiv',
        '/cambarellus-puer',
        '/articles/cambarellus-puer',
        '/verbotene-tiere',
        '/articles/verbotene-tiere',
        '/procambarus',
        '/articles/procambarus',
        '/purple-zebra-shrimp',
        '/articles/purple-zebra-shrimp',
      ],
    },
  },

  runtimeConfig: {
    // Keys within public, will be also exposed to the client-side
    public: {
      apiBase: 'https://backend.garnele-online.de/wp-json',
      siteUrl: 'https://garnele-online.de/',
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
      title: 'Garnele-Online',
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

  modules: ['bootstrap-vue-3/nuxt', 'nuxt-icon'],

  css: ['~/assets/scss/main.scss'],

  extends: ['nuxt-seo-kit'],
})
