<script setup lang="ts">
import FilterQuery from '~/pages/simple-search/_components/FilterQuery.vue';
import SearchSelect from '~/pages/simple-search/_components/SearchSelect.vue';
import { omit } from '~/pages/simple-search/_utils/object';
import {
  resolveDiscoverSearchOptions,
  searchOptionsToSearchParams,
  searchParamsToSearchOptions,
  type SearchOptions,
} from '~/pages/simple-search/_utils/searchParams';

type SelectOption = { value: string; text: string };

type Props = {
  initialSearchOptions: Pick<SearchOptions, 'query' | 'scope'>;
  scopeOptions: SelectOption[];
  valueOptions: SelectOption[];
  operatorOptions: SelectOption[];
};

const props = defineProps<Props>();

const { t } = useI18n();
const route = useRoute();
const router = useRouter();

const searchOptions = reactive({
  query: props.initialSearchOptions.query ?? '',
  scope: props.initialSearchOptions.scope ?? props.scopeOptions[0]?.value ?? '',
});

const routeSearchParams = computed(() => {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(route.query)) {
    for (const entry of Array.isArray(value) ? value : [value]) {
      params.append(key, entry ?? '');
    }
  }

  return params;
});

const currentFilterFields = computed(() => {
  const searchOptions = searchParamsToSearchOptions(routeSearchParams.value);

  return Object.entries(searchOptions)
    .filter(([key]) => key.startsWith('f.'))
    .map(([key, rawValue]) => {
      const name = key.replace(/^f\./, '');
      const value = String(rawValue);
      const separatorIndex = value.lastIndexOf(',');
      const filterValue = value.slice(0, separatorIndex);
      const operator = value.slice(separatorIndex + 1);

      return { name, value: filterValue, operator };
    });
});

const newFilterField = reactive({
  name: props.valueOptions[0]?.value ?? '',
  value: '',
  operator: props.operatorOptions[0]?.value ?? '',
});

function navigateToSearchParams(searchParams: URLSearchParams) {
  return router.push(`${route.path}?${searchParams}`);
}

function addFilterQuery() {
  const { name, value, operator } = newFilterField;

  const resolvedOptions = resolveDiscoverSearchOptions(
    routeSearchParams.value,
    searchOptions,
    {
      page: 0,
      [`f.${name}`]: `${value},${operator}`,
    } as any,
  );

  const searchParams = searchOptionsToSearchParams(resolvedOptions);

  return navigateToSearchParams(searchParams);
}

function removeFilterQuery(filterName: string) {
  const resolvedOptions = resolveDiscoverSearchOptions(routeSearchParams.value, {
    page: 0,
  });

  delete resolvedOptions[`f.${filterName}`];

  const searchParams = searchOptionsToSearchParams(resolvedOptions);

  return navigateToSearchParams(searchParams);
}

function search() {
  const resolvedOptions = resolveDiscoverSearchOptions(
    routeSearchParams.value,
    searchOptions,
  );

  const searchParams = searchOptionsToSearchParams(
    omit(resolvedOptions, 'page'),
  );

  return navigateToSearchParams(searchParams);
}
</script>

<template>
  <CollapsibleRoot
    variant="subtle"
    class="overflow-clip rounded-xl bg-white"
    open
  >
    <template #trigger>
      <p>{{ t('simple_search_filters_search_by') }}</p>
    </template>

    <div class="flex flex-col gap-2 rounded-xl bg-white p-4">
      <div class="flex flex-col gap-8 rounded-xl bg-white">
        <form
          class="flex flex-col gap-2"
          @submit.prevent="search"
        >
          <div class="flex gap-2 max-[1160px]:flex-col min-[1160px]:items-stretch">
            <div class="min-[1160px]:w-[40%]">
              <SearchSelect v-model="searchOptions.scope" :aria-label="t('simple_search_filters_scope_label')">
                <option
                  v-for="{ text, value } in props.scopeOptions"
                  :key="value"
                  :value="value"
                >
                  {{ text }}
                </option>
              </SearchSelect>
            </div>

            <InputText
              v-model="searchOptions.query"
              type="text"
              :aria-label="t('simple_search_filters_query_label')"
              :placeholder="t('simple_search_filters_query_placeholder')"
              class="basis-full self-stretch p-2"
            />

            <Button
              variant="primary"
              size="sm"
              class="flex-end text-nowrap"
            >
              {{ t('simple_search_filters_search_button') }}
            </Button>
          </div>
        </form>

        <div
          v-if="currentFilterFields.length > 0"
          class="flex flex-col gap-2 rounded-xl"
        >
          <div
            v-for="filter in currentFilterFields"
            :key="filter.name"
            class="flex w-full gap-2 max-[1160px]:flex-col"
          >
            <FilterQuery
              v-bind="filter"
              :field-options="props.valueOptions"
              :operator-options="props.operatorOptions"
              :title="t('simple_search_filters_edit_tooltip')"
              disabled
            />

            <Button
              variant="ghost"
              size="sm"
              class="text-nowrap"
              @click="removeFilterQuery(filter.name)"
            >
              {{ t('simple_search_filters_remove') }}
            </Button>
          </div>
        </div>
      </div>

      <DropdownSeparator />

      <form
        class="flex w-full gap-2 max-[1160px]:flex-col"
        @submit.prevent="addFilterQuery"
      >
        <FilterQuery
          v-model:name="newFilterField.name"
          v-model:operator="newFilterField.operator"
          v-model:value="newFilterField.value"
          :placeholder="t('simple_search_filters_placeholder')"
          :field-options="props.valueOptions"
          :operator-options="props.operatorOptions"
        />

        <Button
          variant="ghost"
          size="sm"
          class="text-nowrap"
        >
          {{ t('simple_search_filters_add') }}
        </Button>
      </form>
    </div>
  </CollapsibleRoot>
</template>
