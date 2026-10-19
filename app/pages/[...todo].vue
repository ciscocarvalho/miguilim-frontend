<!--
  If this file is renamed or moved, update the corresponding path in the
  `pages:extend` hook in `nuxt.config.ts`.
-->

<script setup lang="ts">
import SectionTitle from "~/components/SectionTitle.vue";
const route = useRoute();

definePageMeta({
  validate: () => import.meta.dev,
});
</script>

<template>
  <main class="p-8 h-125">
    <h1 class="font-semibold">
      <SectionTitle text="TODO" size="lg" />
    </h1>

    <p>Page not implemented yet:</p>

    <p class="break-all">{{ route.fullPath }}</p>
  </main>
</template>
