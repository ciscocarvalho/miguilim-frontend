<script setup lang="ts">
import { computed, ref } from 'vue'
import { cn } from 'tailwind-variants'
import type { CollapsibleGroup } from './context'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    group?: CollapsibleGroup
    value?: string
    open?: boolean
    variant?: 'default' | 'subtle'
    class?: string
    triggerClass?: string
    contentClass?: string
  }>(),
  {
    open: false,
    variant: 'default',
  },
)

const localOpen = ref(props.open)

const isOpen = computed(() => {
  if (props.group !== undefined && props.value !== undefined) {
    return props.group.isOpen(props.value)
  }

  return localOpen.value
})

const rootClass = computed(() => cn('w-full', props.class))

const triggerClasses = computed(() =>
  cn(
    'flex w-full items-center justify-between gap-1',
    props.variant === 'subtle' ? 'text-[#333]' : '',
    props.triggerClass,
    isOpen.value && props.variant === 'default'
      ? 'bg-[#04132A] text-white hover:bg-[#04132A]'
      : '',
  ),
)

const contentClasses = computed(() =>
  cn(
    props.variant === 'default'
      ? 'border-2 border-t-0 border-[#04132A]'
      : '',
    props.contentClass,
  ),
)

function toggle() {
  if (props.group !== undefined && props.value !== undefined) {
    props.group.toggle(props.value)
  } else {
    localOpen.value = !localOpen.value
  }
}
</script>

<template>
  <div
    :class="rootClass"
    :data-state="isOpen ? 'open' : 'closed'"
  >
    <Button
      v-bind="$attrs"
      :class="triggerClasses"
      :aria-expanded="isOpen"
      :data-state="isOpen ? 'open' : 'closed'"
      type="button"
      @click="toggle"
    >
      <span class="flex min-w-0 items-center gap-1">
        <slot name="icon" />
        <slot name="trigger" />
      </span>

      <Icon
        :name="
          isOpen
            ? 'heroicons:chevron-up-solid'
            : 'heroicons:chevron-down-solid'
        "
        size="16px"
        class="size-4 shrink-0 pointer-events-none"
      />
    </Button>

    <div
      class="grid overflow-hidden transition-[grid-template-rows,opacity] duration-[250ms] ease-out"
      :class="
        isOpen
          ? 'grid-rows-[1fr] opacity-100'
          : 'grid-rows-[0fr] opacity-0'
      "
      :aria-hidden="!isOpen"
      :inert="!isOpen"
    >
      <div :class="cn('min-h-0 overflow-hidden', contentClasses)">
        <slot />
      </div>
    </div>
  </div>
</template>
