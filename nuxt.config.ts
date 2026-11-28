// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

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
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',
  runtimeConfig: {
    public: { apiBase: '', apiMock: true }
  },
  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    locales: [{ code: 'en', language: 'en-US', file: 'en.json', name: 'English' }]
  },
  colorMode: { classSuffix: '', preference: 'system', fallback: 'light' },
  fonts: {
    provider: 'google',
    families: [
      { name: 'Noto Serif', provider: 'google', weights: [400, 600, 700] },
      { name: 'Noto Sans', provider: 'google', weights: [400, 500, 600, 700] },
      { name: 'Noto Sans Thai', provider: 'google', weights: [400, 500, 600, 700] }
    ]
  },
  vite: {
    plugins: [tailwindcss()]
  }
})
