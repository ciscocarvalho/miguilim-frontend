<script setup lang="ts">
import { tv } from 'tailwind-variants';
import SearchSelect from './SearchSelect.vue';

type SelectOption = { value: any; text: string };

const props = withDefaults(
  defineProps<{
    fieldOptions: SelectOption[];
    operatorOptions: SelectOption[];
    title?: string;
    placeholder?: string;
    disabled?: boolean;
  }>(),
  {
    disabled: false,
  },
);

const name = defineModel<string>('name', { required: true });
const operator = defineModel<string>('operator', { required: true });
const value = defineModel<string>('value', { required: true });

const { t } = useI18n();

const variantResolver = tv({
  base: ['p-2'],
  variants: {
    disabled: {
      true: 'opacity-75 cursor-not-allowed',
    },
  },
});

const variantClass = computed(() =>
  variantResolver({ disabled: props.disabled }),
);
</script>

<template>
  <SearchSelect
    v-model="name"
    :aria-label="t('simple_search_filters_field_label')"
    :title="props.title"
    :disabled="props.disabled"
    :class="variantClass"
  >
    <option
      v-for="{ text, value } in props.fieldOptions"
      :key="value"
      :value="value"
    >
      {{ text }}
    </option>
  </SearchSelect>

  <SearchSelect
    v-model="operator"
    :aria-label="t('simple_search_filters_operator_label')"
    :title="props.title"
    :disabled="props.disabled"
    :class="variantClass"
  >
    <option
      v-for="{ text, value } in props.operatorOptions"
      :key="value"
      :value="value"
    >
      {{ text }}
    </option>
  </SearchSelect>

  <InputText
    v-model="value"
    type="text"
    :aria-label="t('simple_search_filters_value_label')"
    :title="props.title"
    :placeholder="props.placeholder"
    :disabled="props.disabled"
    :class="variantClass"
  />
</template>
