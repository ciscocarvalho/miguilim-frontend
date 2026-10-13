<script setup lang="ts">
defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  toggle: [];
}>();

const { t } = useI18n();
</script>

<template>
  <div class="p-4 lg:hidden">
    <Button
      class="flex items-center justify-center border border-gray-300"
      :aria-label="open ? t('close_menu') : t('open_menu')"
      :aria-expanded="open"
      @click="emit('toggle')"
    >
      <Icon
        :name="
          open
            ? 'heroicons:x-mark-solid'
            : 'heroicons:bars-3-solid'
        "
        size="24px"
        class="size-6 shrink-0 pointer-events-none"
      />
    </Button>
  </div>
</template>
