// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/icon/module',
    '@nuxt/image',
    '@nuxtjs/i18n',
    '@nuxtjs/color-mode',
    '@nuxt/fonts'
  ],
  devtools: { enabled: true },
  app: {
    // Styles live in main.css and are disabled under prefers-reduced-motion.
    pageTransition: { name: 'page', mode: 'out-in' }
  },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',
  runtimeConfig: {
    public: { apiBase: '', apiMock: true, siteUrl }
  },
  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    // String (not a function): i18n copies it into runtimeConfig.public.i18n, so
    // NUXT_PUBLIC_I18N_BASE_URL overrides it at runtime (function values are lost in serialization).
    baseUrl: siteUrl,
    locales: [{ code: 'en', language: 'en-US', file: 'en.json', name: 'English' }]
  },
  colorMode: { classSuffix: '', preference: 'system', fallback: 'light' },
  fonts: {
    provider: 'google',
    defaults: { styles: ['normal'], subsets: ['latin', 'latin-ext', 'vietnamese'] },
    families: [
      { name: 'Inter', weights: [400, 500, 600, 700] },
      { name: 'Noto Sans Thai', weights: [400, 500, 600, 700], subsets: ['thai'], global: true }
    ]
  },
  vite: {
    plugins: [tailwindcss()]
  }
})
