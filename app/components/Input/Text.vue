<script setup lang="ts">
  import { cn } from "tailwind-variants";

  const props = defineProps<{ class: string }>();
  const model = defineModel<string>();
</script>

<template>
  <input
    v-bind="$attrs"
    v-model="model"
    :class="cn('h-full w-full rounded-lg border border-solid border-[#E8E8E8]', props.class)"
  />
</template>
