<script setup lang="ts">
import AbecSeal from "~/assets/images/abec-seal.svg";
import DiamondSeal from "~/assets/images/diamond-seal.svg";
import OpenScienceSeal from "~/assets/images/open-science-seal.svg";
const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
  <form
    method="get"
    :action="localePath('/simple-search')"
    class="flex w-full flex-col justify-center gap-4"
  >
    <div
      class="flex items-center justify-between gap-2 rounded-lg p-2 shadow-[0px_0px_74px_0px_rgba(0,0,0,0.16)]"
    >
      <div class="relative w-full">
        <InputText type="text" name="query" :placeholder="t('search_placeholder')" class="size-full p-4" />
        <NuxtLink
          class="absolute top-1/2 right-4 -translate-y-1/2 text-[#003b7a] underline hover:text-[#00264d] max-sm:hidden"
          :to="localePath('/simple-search')"
        >
          {{t('advanced_search')}}
        </NuxtLink>
      </div>
      <Button
        class="rounded-lg bg-[#071D41] px-8 text-[1.2rem] text-white hover:bg-[#04132A]"
        type="submit"
      >
        {{t('search')}}
      </Button>
    </div>

    <div class="flex items-center justify-center select-none">
      <div class="flex flex-wrap items-center justify-center gap-3 px-4 py-2">
        <Button as="label" variant="secondary" class="flex items-center gap-3 px-3 py-2">
          <img class="w-16" :src="OpenScienceSeal" :alt="t('open_science_seal')" draggable="false" />
          <InputCheckbox id="checkAcessoAberto" name="checkAcessoAberto"  />
        </Button>
        <Button as="label" variant="secondary" class="flex items-center gap-3 px-3 py-2">
          <img class="w-16" :src="DiamondSeal" :alt="t('diamond_seal')" draggable="false" />
          <InputCheckbox id="checkDiamante" name="checkDiamante" />
        </Button>
        <Button as="label" variant="secondary" class="flex items-center gap-3 px-3 py-2">
          <img class="w-16" :src="AbecSeal" :alt="t('abec_seal')" draggable="false" />
          <InputCheckbox id="checkAbec" name="checkAbec" />
        </Button>
      </div>
    </div>
  </form>
</template>
