<script setup lang="ts">
import { computed, type Component, type HTMLAttributes } from 'vue'
import { cn, tv } from 'tailwind-variants'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(
  defineProps<{
    as?: string | Component
    variant?: 'default' | 'primary' | 'secondary' | 'ghost'
    size?: 'sm' | 'md'
    disabled?: boolean
    loading?: boolean
    class?: HTMLAttributes['class']
  }>(),
  {
    as: 'button',
    disabled: false,
    loading: false,
  },
)

const variantResolver = tv({
  base: 'cursor-pointer duration-200',

  variants: {
    variant: {
      default: 'hover:bg-[#EEE]',
      primary: 'rounded-lg bg-[#071D41] text-white hover:bg-[#04132A]',
      secondary: 'rounded-lg border border-[#E8E8E8] bg-white hover:bg-[#F8F8F8]',
      ghost: 'rounded-md border hover:bg-[#04132A] hover:text-white',
    },

    size: {
      sm: 'h-10 px-4 py-2 text-[0.90rem]',
      md: 'p-4',
    },

    disabled: {
      true: 'cursor-not-allowed opacity-50',
      false: '',
    },
  },

  compoundVariants: [
    {
      variant: 'default',
      disabled: true,
      class: 'hover:bg-transparent',
    },
    {
      variant: 'primary',
      disabled: true,
      class: 'hover:bg-[#071D41] hover:text-white',
    },
    {
      variant: 'ghost',
      disabled: true,
      class: 'hover:bg-transparent hover:text-inherit',
    },
    {
      variant: 'secondary',
      disabled: true,
      class: 'hover:bg-white',
    },
  ],

  defaultVariants: {
    variant: 'default',
    size: 'md',
    disabled: false,
  },
})

const isDisabled = computed(() => props.disabled || props.loading)

const buttonClass = computed(() =>
  cn(
    variantResolver({
      variant: props.variant,
      size: props.size,
      disabled: isDisabled.value,
    }),
    props.class,
    props.loading && 'relative',
  ),
)
</script>

<template>
  <component
    :is="props.as"
    :class="buttonClass"
    :aria-disabled="isDisabled"
    :aria-busy="props.loading"
    v-bind="$attrs"
    :disabled="props.as === 'button' ? isDisabled : undefined"
  >
    <span
      class="contents"
      :class="{ invisible: props.loading }"
    >
      <slot />
    </span>

    <svg
      v-if="props.loading"
      class="absolute inset-0 m-auto size-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        class="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="4"
      />
      <path
        class="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  </component>
</template>
