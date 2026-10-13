<script setup lang="ts">
const separatorClass = 'my-2 border-t border-[#F2F2F2]'
</script>

<template>
  <slot :separator-class="separatorClass" />
</template>
