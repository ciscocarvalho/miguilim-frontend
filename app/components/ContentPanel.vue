<script setup lang="ts">
import { cn } from "tailwind-variants";

const { title, class: className } = defineProps<{
  title: string;
  class?: string;
}>();
</script>

<template>
  <div :class="cn('overflow-clip rounded-lg border border-[#dcdcdc]', className)">
    <div class="bg-[#04132A] px-[15px] py-2.5 text-white">
      <h1>{{title}}</h1>
    </div>

    <slot />
  </div>
</template>
