import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/a11y',
    '@nuxt/eslint',
    '@nuxt/hints',
    '@nuxt/icon/module',
    '@nuxt/image',
    '@nuxt/test-utils/module',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    '@vueuse/nuxt',
  ],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  // components: {
  ignore: ['**/_*.vue', '**/_*/**'],
  // },
  site: {
    name: 'Miguilim',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  pages: {
    pattern: ['**/*.vue'],
  },
  css: ['~/assets/css/global-styles.css'],
  i18n: {
    detectBrowserLanguage: false,
    defaultLocale: 'pt-br',
    locales: [
      {
        code: 'pt-br',
        language: 'pt-BR',
        file: 'pt-br.json',
        name: "Português (Brasil)",
      },
      {
        code: 'en',
        language: 'en-US',
        file: 'en.json',
        name: "English",
      },
    ],
  },
})
