<script setup lang="ts">
  const siteConfig = useSiteConfig();
  const route = useRoute();
  const { t } = useI18n();

  useHead({
    title: computed(() => t('home_title')),
    titleTemplate: (title) => {
      if (title === undefined && siteConfig.name === undefined) {
        return route.path;
      } else if (title === undefined) {
        return siteConfig.name;
      } else {
        return title;
      }
    },
    script: [{ src: "https://vlibras.gov.br/app/vlibras-plugin.js" }],
  })
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
