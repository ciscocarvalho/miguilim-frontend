<script setup lang="ts">
const emit = defineEmits<{
  'set-locale': [value: string],
}>()

const { locale, locales } = useI18n();
const localeOptions = computed(() =>
  locales.value.map(({ code, name }) => ({ code, name }))
)

function getLocaleName(code: string): string {
  return locales.value.find(item => item.code === code)?.name ?? code
}
</script>

<template>
  <DropdownRoot v-if="localeOptions.length > 1">
    <DropdownTrigger v-slot="{ triggerProps, open }">
      <Button
        v-bind="triggerProps"
        class="flex items-center justify-center gap-1"
        :class="
          open
            ? 'bg-[#04132A] text-white hover:bg-[#04132A]'
            : ''
        "
        :aria-label="getLocaleName(locale)"
      >
        <Icon
          name="heroicons:globe-alt-solid"
          size="24px"
          class="size-6 shrink-0 pointer-events-none"
        />
        <Icon
          :name="
            open
              ? 'heroicons:chevron-up-solid'
              : 'heroicons:chevron-down-solid'
          "
          size="16px"
          class="size-4 shrink-0 pointer-events-none"
        />
      </Button>
    </DropdownTrigger>

    <DropdownContent
      v-slot="{ contentProps, contentClass, close }"
      placement="bottom-end"
    >
      <ul
        v-bind="contentProps"
        :class="[
          contentClass,
          'min-w-44 rounded bg-white py-2 shadow-md ring-1 ring-black/10',
        ]"
      >
        <li
          v-for="option in localeOptions"
          :key="option.code"
        >
          <DropdownItem v-slot="{ itemClass }">
            <Button
              :class="[
                itemClass,
                'w-full px-5 py-2.5 text-start text-nowrap',
                option.code === locale
                  ? 'bg-[#04132A] text-white hover:bg-[#04132A]'
                  : '',
              ]"
              @click="
                () => {
                  close()
                  emit('set-locale', option.code)
                }
              "
            >
              {{ option.name }}
            </Button>
          </DropdownItem>
        </li>
      </ul>
    </DropdownContent>
  </DropdownRoot>
</template>
