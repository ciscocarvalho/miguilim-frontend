import tailwindcss from "@tailwindcss/vite";
import { readAppConfig } from "./app/config";
import { resolve } from "node:path";

const config = await readAppConfig();

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  hooks: {
    'pages:extend'(pages) {
      if (process.env.NODE_ENV === 'development' && config.showTodoPage) {
        return;
      }

      const todoPagePath = resolve(
        process.cwd(),
        'app/pages/[...todo].vue',
      ).replaceAll('\\', '/');

      const index = pages.findIndex(({ file }) =>
        file?.replaceAll('\\', '/') === todoPagePath
      );

      if (index !== -1) {
        pages.splice(index, 1);
      }
    },
  },
  typescript: {
    tsConfig: {
      vueCompilerOptions: {
        checkUnknownComponents: true,
      },
    },
  },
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
  site: {
    name: config.siteName,
  },
  vite: {
    plugins: [tailwindcss()],
  },
  pages: {
    pattern: [
      '**/*.vue',
      '!**/_*/**',
      '!**/_*.vue'
    ],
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
