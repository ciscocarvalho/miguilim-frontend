<script setup lang="ts">
import { getPaginationPages } from '~/pages/simple-search/_utils/pagination';
import {
  resolveDiscoverSearchOptions,
  searchOptionsToSearchParams,
} from '~/pages/simple-search/_utils/searchParams';

type Props = {
  number: number;
  totalElements: number;
  size: number;
  totalPages: number;
};

const props = defineProps<Props>();

const { t } = useI18n();
const route = useRoute();
const router = useRouter();

const firstElementNumber = computed(() => props.number * props.size);

function gotoPage(pageNumber: number) {
  const currentSearchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(route.query)) {
    for (const entry of Array.isArray(value) ? value : [value]) {
      currentSearchParams.append(key, entry ?? '');
    }
  }

  const resolvedOptions = resolveDiscoverSearchOptions(currentSearchParams, {
    page: pageNumber,
  });

  const searchParams = searchOptionsToSearchParams(resolvedOptions);

  return router.push(`${route.path}?${searchParams}`);
}

const viewportWidth = ref(0);

const maxVisiblePages = computed(() => {
  if (viewportWidth.value < 768) {
    return 5;
  } else if (viewportWidth.value < 1024) {
    return 7;
  } else {
    return 10;
  }
});

const pages = computed(() => {
  return getPaginationPages(props.number + 1, props.totalPages, maxVisiblePages.value);
});

function updateViewportWidth() {
  viewportWidth.value = window.innerWidth;
}

onMounted(() => {
  updateViewportWidth();
  window.addEventListener('resize', updateViewportWidth, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('resize', updateViewportWidth);
});
</script>

<template>
  <div class="flex w-full items-center justify-end gap-2 flex-wrap">
    <p>
      {{
        t('simple_search_pagination_results', {
          start: firstElementNumber + 1,
          end: Math.min(firstElementNumber + props.size, props.totalElements),
          total: props.totalElements,
        })
      }}
    </p>

    <div class="flex gap-2 flex-wrap justify-center items-center">
      <Button
        v-if="props.number + 1 > 1"
        variant="ghost"
        size="sm"
        @click="gotoPage(props.number - 1)"
      >
        {{ t('simple_search_pagination_previous') }}
      </Button>

      <Button
        v-for="(page, i) in pages"
        :key="i"
        :variant="page === props.number + 1 ? 'primary' : 'ghost'"
        size="sm"
        :disabled="page === '...' || page === props.number + 1"
        @click="page !== '...' && gotoPage(Number(page) - 1)"
      >
        {{ page }}
      </Button>

      <Button
        v-if="props.totalPages > props.number + 1"
        variant="ghost"
        size="sm"
        @click="gotoPage(props.number + 1)"
      >
        {{ t('simple_search_pagination_next') }}
      </Button>
    </div>
  </div>
</template>
