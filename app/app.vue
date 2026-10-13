<script setup lang="ts">
  const siteConfig = useSiteConfig();
  const { t } = useI18n();

  useHead({
    title: computed(() => t('home_title')),
    titleTemplate: (title) => title ? `${siteConfig.name}: %s` : siteConfig.name,
    script: [{ src: "https://vlibras.gov.br/app/vlibras-plugin.js" }],
  })
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
