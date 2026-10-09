import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/a11y', '@nuxt/eslint', '@nuxt/hints', '@nuxt/icon/module', '@nuxt/image', '@nuxt/test-utils/module', '@nuxtjs/i18n', '@nuxtjs/seo'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  vite: {
    plugins: [tailwindcss()],
  },
  pages: {
    pattern: ['**/*.vue'],
  },
  ignore: [
    'app/pages/**/_*',
    'app/pages/**/_*/**',
  ],
  css: ['~/assets/css/global-styles.css'],
  i18n: {
    defaultLocale: 'pt-br',
    locales: [
      {
        code: 'pt-br',
        language: 'pt-BR',
        name: 'Português (Brasil)',
      },
      {
        code: 'en',
        language: 'en',
        name: 'English',
      },
    ],
  },
})
