<script setup lang="ts">
import { tv, type VariantProps } from "tailwind-variants";

const variantResolver = tv({
  base: [
    "block",
    "mb-6",
    "text-[#071D41]",
    "after:mt-1",
    "after:block",
    "after:h-0.5",
    "after:w-8",
    "after:rounded-xs",
    "after:bg-[#FFD100]",
    "after:transition-[all_ease_0.2s]",
    "hover:after:w-6",
    "hover:after:rounded-xs",
    "hover:after:transition-[all_ease_0.2s]",
    "hover:after:bg-[#04132A]",
  ],

  variants: {
    size: {
      sm: "text-[0.75rem]",
      md: "text-[1.5rem]",
      lg: "text-[2.25rem]",
    },
  },

  defaultVariants: {
    size: "md",
  },
});

type TitleVariants = VariantProps<typeof variantResolver>;

type Props = {
  class?: string;
  text: string;
  size?: TitleVariants["size"];
};

const props = defineProps<Props>();
</script>

<template>
  <span :class="variantResolver({ size: props.size, class: props.class })">
    {{props.text}}
  </span>
</template>
