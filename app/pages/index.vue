<script setup lang="ts">
import MainHeader from "~/pages/_components/MainHeader.vue";
import NewsCarousel from "~/pages/_components/NewsCarousel.vue";
import ScienceAreaGrid from "~/pages/_components/ScienceAreaGrid.vue";
import SearchForm from "~/pages/_components/SearchForm.vue";

const { t } = useI18n();

useHead({ title: computed(() => t('home_title')) });
</script>

<template>
  <main class="mt-8">
    <MainHeader />

    <div class="py-8">
      <SearchForm />
    </div>

    <div class="ScienceAreaGrid" />

    <div class="NewsCarousel" />

    <ScienceAreaGrid />

    <NewsCarousel />

    <div
      role="alert"
      class="rounded-sm border border-[#9acfea] bg-[linear-gradient(to_bottom,#d9edf7_0,#b9def0_100%)] bg-repeat-x p-4 text-[1rem] text-[#3a87ad]"
    >
      <div class="flex items-center justify-start gap-1">
        <Icon
          name="heroicons:information-circle-solid"
          class="size-4 shrink-0 pointer-events-none"
        />
        <p><b>{{t('important')}}</b></p>
      </div>
      <p class="text-[#333]">
        {{t('important_notice')}}
      </p>
    </div>
  </main>

  <div class="Partners" />
</template>
