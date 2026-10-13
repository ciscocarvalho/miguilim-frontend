<script setup lang="ts">
import { computed } from 'vue'
import { useDropdownContext } from '~/components/dropdown/context'

const context = useDropdownContext()

const triggerProps = computed(() => ({
  id: context.triggerId,
  type: 'button' as const,
  'aria-expanded': context.open.value,
  'aria-controls': context.contentId,
  onClick: context.toggle,
}))
</script>

<template>
  <slot
    :trigger-props="triggerProps"
    :open="context.open.value"
  />
</template>
