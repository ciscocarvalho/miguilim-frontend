<script setup lang="ts">
import { cn } from "tailwind-variants";
type Props = {
  class?: string;
}
const props = defineProps<Props>();
const model = defineModel();
</script>

<template>
  <input v-model="model" type="checkbox" :class="cn('size-4 accent-[#071D41] cursor-pointer', props.class)" />
</template>
