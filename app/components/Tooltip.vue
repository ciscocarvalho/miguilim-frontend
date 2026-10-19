<script setup lang="ts">
import { ref } from "vue";

const id = `tooltip-${useId()}`;
const trigger = ref<HTMLElement | null>(null);
const open = ref(false);
const position = ref({ left: 0, top: 0 });

function show() {
  const rect = trigger.value!.getBoundingClientRect();

  position.value = {
    left: rect.left + rect.width / 2,
    top: rect.top,
  };

  open.value = true;
}
</script>

<style scoped>
.tooltip-enter {
  animation: tooltip-appear 200ms ease-in-out both;
}

@keyframes tooltip-appear {
  from {
    opacity: 0;
    scale: 0.9;
  }

  to {
    opacity: 1;
    scale: 1;
  }
}
</style>

<template>
  <span
    ref="trigger"
    class="inline-flex cursor-pointer"
    @mouseenter="show"
    @mouseleave="open = false"
  >
    <slot name="trigger" :id="id" />
  </span>

  <Teleport to="body">
    <div
      v-if="open"
      :id="id"
      role="tooltip"
      :style="{ left: `${position.left}px`, top: `${position.top}px` }"
      class="fixed z-999999 -translate-x-1/2 -translate-y-[calc(100%+8px)] rounded bg-[#04132a] text-white text-center origin-[center_center] py-2 px-4 tooltip-enter"
    >
      <slot name="content" />
    </div>
  </Teleport>
</template>
