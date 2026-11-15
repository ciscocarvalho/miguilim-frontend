<script setup lang="ts">
import { cn } from "tailwind-variants";

const props = defineProps<{ class?: string; }>();
</script>

<template>
  <a
    :class="cn(
      'text-[#292A89] selection:bg-[#04132A] selection:text-white hover:text-[#2A6496] hover:underline focus:text-[#2A6496] focus:underline',
      props.class,
    )"
  >
    <slot />
  </a>
</template>
