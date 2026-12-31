const runtimeEnv = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {}
const siteUrl = (runtimeEnv.SITE_URL || 'https://snigdhaos.org').replace(/\/+$/, '')
const siteOrigin = (() => {
  try {
    return new URL(siteUrl).origin
  } catch {
    return siteUrl
  }
})()
const rawBaseUrl = runtimeEnv.NUXT_APP_BASE_URL || '/'
const appBaseUrl = rawBaseUrl.endsWith('/') ? rawBaseUrl : `${rawBaseUrl}/`
const isRootBase = appBaseUrl === '/'
const withBase = (path: string) => `${appBaseUrl.replace(/\/+$/, '')}${path}`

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
    '@fontsource/dm-sans/400.css',
    '@fontsource/dm-sans/500.css',
    '@fontsource/dm-sans/600.css',
    '@fontsource/anton/400.css',
    '@fontsource/ibm-plex-mono/400.css',
    '@fontsource/ibm-plex-mono/500.css',
    '@fontsource/ibm-plex-mono/600.css',
    '~/assets/css/main.css',
  ],

  ui: {
    fonts: false,
    colorMode: true,
  },

  colorMode: {
    preference: 'light',
    fallback: 'light',
    classSuffix: '',
    storageKey: 'snigdhaos-theme',
  },

  site: {
    url: siteOrigin,
    name: 'Snigdha OS',
    description: 'Snigdha OS is an independent Arch Linux distribution featuring Eclipse (KDE Plasma 6 Wayland), Decentralize (amnesic live OS), WSL developer rootfs, and native Rust/Qt tooling.',
    defaultLocale: 'en',
  },

  sitemap: {
    zeroRuntime: true,
    exclude: ['/404'],
  },

  robots: {
    robotsTxt: isRootBase,
    groups: [
      {
        userAgent: ['*'],
        allow: ['/'],
      },
      {
        // AI search/answer engines: welcome, so Snigdha OS can be cited.
        userAgent: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Google-Extended', 'PerplexityBot', 'Applebot-Extended'],
        allow: ['/'],
      },
      {
        // Common Crawl derivatives feed model training corpora; opt out.
        userAgent: ['CCBot'],
        disallow: ['/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  },

  app: {
    baseURL: appBaseUrl,
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s — Snigdha OS',
      title: 'Snigdha OS',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#FFFFFF', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#09090B', media: '(prefers-color-scheme: dark)' },
        { name: 'author', content: 'Snigdha OS Project' },
        { property: 'og:site_name', content: 'Snigdha OS' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'referrer', content: 'strict-origin-when-cross-origin' },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: withBase('/favicon.svg') },
        { rel: 'apple-touch-icon', href: withBase('/brand/snigdhaos.svg') },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  runtimeConfig: {
    public: {
      siteUrl,
    },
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
        '/guides/verifying-builds',
        '/about',
        '/contact',
        '/sitemap.xml',
        ...(isRootBase ? ['/robots.txt'] : []),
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
