<script setup lang="ts">
const itemClass =
  'block w-full text-left transition-colors hover:bg-gray-100 focus-visible:bg-gray-100'
</script>

<template>
  <slot :item-class="itemClass" />
</template>
