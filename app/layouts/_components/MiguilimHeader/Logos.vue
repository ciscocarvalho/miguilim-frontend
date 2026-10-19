<script setup lang="ts">
import ibictLogo from '~/assets/images/ibict-logo.png';
import miguilimLogo from '~/assets/images/miguilim-logo.png';

const localePath = useLocalePath();
const { t } = useI18n();
</script>

<template>
  <div
    class="flex shrink-0 items-center justify-between gap-[15px] p-[15px]"
  >
    <a
      href="https://ibict.br"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        class="h-[45px] min-h-[45px] min-w-fit"
        :src="ibictLogo"
        :alt="t('ibict_logo')"
      >
    </a>

    <NuxtLink :to="localePath('/')">
      <img
        class="h-[50px] min-h-[50px] min-w-fit"
        :src="miguilimLogo"
        :alt="t('miguilim_logo')"
      >
    </NuxtLink>
  </div>
</template>
