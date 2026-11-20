<script setup lang="ts">
import { useAttrs } from 'vue';
import { cn } from 'tailwind-variants';

defineOptions({ inheritAttrs: false });

const model = defineModel<string>({ required: true });
const attrs = useAttrs();

function getSelectAttrs() {
  const { class: className, ...selectAttrs } = attrs;

  return {
    ...selectAttrs,
    class: cn(
      'h-10 w-full appearance-none rounded-lg border border-solid border-[#E8E8E8] bg-[#efefef] px-2 pr-8 tracking-[0.5px] text-ellipsis whitespace-nowrap [outline:none]',
      className as string | undefined,
    ),
  };
}
</script>

<template>
  <div class="relative">
    <select v-model="model" v-bind="getSelectAttrs()">
      <slot />
    </select>

    <Icon
      aria-hidden="true"
      name="heroicons:chevron-down-solid"
      class="size-4 shrink-0 pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 -translate-x-1/2 z-999"
    />
  </div>
</template>
