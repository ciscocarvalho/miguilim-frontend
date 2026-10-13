<script setup lang="ts">
const headerClass = 'cursor-default py-2 px-5 text-[#999]';
</script>

<template>
  <slot :header-class="headerClass" />
</template>
