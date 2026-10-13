<script setup lang="ts">
import { computed } from 'vue'
import { useDropdownContext } from '~/components/dropdown/context'

const props = withDefaults(
  defineProps<{
    placement?: 'bottom-start' | 'bottom-end'
  }>(),
  {
    placement: 'bottom-start',
  },
)

const context = useDropdownContext()

const contentProps = computed(() => ({
  id: context.contentId,
}))

const contentClass = computed(() => [
  'absolute top-full z-40 mt-1',
  props.placement === 'bottom-end' ? 'right-0' : 'left-0',
])
</script>

<template>
  <slot
    v-if="context.open.value"
    :content-props="contentProps"
    :content-class="contentClass"
    :close="context.close"
  />
</template>
