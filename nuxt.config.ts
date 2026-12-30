const siteUrl = 'https://snigdhaos.org'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  future: {
    compatibilityVersion: 4,
  },
  devtools: { enabled: false },
  telemetry: false,

  modules: [
    '@nuxt/ui',
    '@nuxt/content',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    'motion-v/nuxt',
    '@nuxt/eslint',
  ],

  css: [
    '@fontsource-variable/instrument-sans',
    '@fontsource-variable/jetbrains-mono',
    '~/assets/css/main.css',
  ],

  ui: {
    fonts: false,
    colorMode: true,
  },

  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    classSuffix: '',
    storageKey: 'snigdhaos-theme',
  },

  site: {
    url: siteUrl,
    name: 'Snigdha OS',
    description: 'An independently engineered Arch Linux operating system with a refined KDE Plasma 6 desktop, focused system tools, and an open-source ecosystem.',
    defaultLocale: 'en',
  },

  sitemap: {
    zeroRuntime: true,
    exclude: ['/404'],
  },

  robots: {
    groups: [
      {
        userAgent: ['*'],
        allow: ['/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s — Snigdha OS',
      title: 'Snigdha OS',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0D1119', media: '(prefers-color-scheme: dark)' },
        { name: 'theme-color', content: '#F3F5FA', media: '(prefers-color-scheme: light)' },
        { name: 'author', content: 'Snigdha OS Project' },
        { property: 'og:site_name', content: 'Snigdha OS' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/brand/snigdhaos.svg' },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  nitro: {
    static: true,
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        '/discover',
        '/editions',
        '/editions/eclipse',
        '/editions/decentralize',
        '/desktop',
        '/apps',
        '/projects',
        '/downloads',
        '/docs',
        '/community',
        '/journal',
        '/about',
        '/contact',
        '/sitemap.xml',
        '/robots.txt',
      ],
      failOnError: false,
    },
  },

  routeRules: {
    '/**': { prerender: true },
  },

  experimental: {
    payloadExtraction: true,
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  eslint: {
    config: {
      stylistic: false,
    },
  },
})
