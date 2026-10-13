<script setup lang="ts">
import {
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  useId,
} from 'vue'
import {
  dropdownKey,
  type DropdownContext,
} from '~/components/dropdown/context'

const open = ref(false)
const rootElement = ref<HTMLElement | null>(null)

const id = useId()
const triggerId = `dropdown-trigger-${id}`
const contentId = `dropdown-content-${id}`

function toggle() {
  open.value = !open.value
}

function close(restoreFocus = false) {
  open.value = false

  if (restoreFocus) {
    document.getElementById(triggerId)?.focus()
  }
}

function handlePointerDown(event: PointerEvent) {
  const target = event.target

  if (
    open.value &&
    target instanceof Node &&
    rootElement.value &&
    !rootElement.value.contains(target)
  ) {
    close()
  }
}

function handleKeydown(event: KeyboardEvent) {
  const target = event.target

  if (
    event.key === 'Escape' &&
    open.value &&
    target instanceof Node &&
    rootElement.value?.contains(target)
  ) {
    event.preventDefault()
    close(true)
  }
}

onMounted(() => {
  document.addEventListener('pointerdown', handlePointerDown)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', handlePointerDown)
  document.removeEventListener('keydown', handleKeydown)
})

const context: DropdownContext = {
  open,
  triggerId,
  contentId,
  toggle,
  close,
}

provide(dropdownKey, context)
</script>

<template>
  <div
    ref="rootElement"
    class="relative inline-block"
  >
    <slot
      :open="open"
      :close="close"
    />
  </div>
</template>
