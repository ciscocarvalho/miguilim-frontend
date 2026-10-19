<script setup lang="ts">
  const siteConfig = useSiteConfig();
  const route = useRoute();

  useHead({
    titleTemplate: (title) => {
      if (title === undefined && siteConfig.name === undefined) {
        return route.path;
      } else if (title === undefined) {
        return siteConfig.name;
      } else {
        return title;
      }
    },
    script: [{
      src: "https://vlibras.gov.br/app/vlibras-plugin.js",
      defer: true,
    }],
  })
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
