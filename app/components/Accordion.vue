<script setup lang="ts">
import { ref } from 'vue'
import type { CollapsibleGroup } from './collapsible/context'

const props = withDefaults(
  defineProps<{
    type?: 'single' | 'multiple'
  }>(),
  {
    type: 'single',
  },
)

const openValue = ref<string>()
const openValues = ref<string[]>([])

const group: CollapsibleGroup = {
  toggle(value) {
    if (props.type === 'single') {
      openValue.value = openValue.value === value ? undefined : value
      return
    }

    openValues.value = openValues.value.includes(value)
      ? openValues.value.filter(openValue => openValue !== value)
      : [...openValues.value, value]
  },

  isOpen(value) {
    return props.type === 'single'
      ? openValue.value === value
      : openValues.value.includes(value)
  },
}
</script>

<template>
  <slot :group="group" />
</template>
