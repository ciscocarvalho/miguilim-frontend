<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();

type FacetValue = {
  label: string;
  count: number;
};

type Facet = {
  name: string;
  limit: number;
  label: string;
  prevLink?: string;
  nextLink?: string;
  values: FacetValue[];
};

type AppliedFilter = {
  name: string;
  label: string;
};

type FacetResponse = {
  facetLimit: number;
  _embedded?: {
    values?: FacetValue[];
  };
  _links?: {
    prev?: { href?: string };
    next?: { href?: string };
  };
};

const props = defineProps<{
  facets: Facet[];
  appliedFilters: AppliedFilter[];
}>();

const currentFacets = ref<Facet[]>(props.facets);
const loadingFacet = ref<string | null>(null);

watch(
  () => props.facets,
  (facets) => {
    currentFacets.value = facets;
  },
);

function getFacetValueHref(facetName: string, value: string) {
  return localePath({
    path: '/simple-search',
    query: {
      ...route.query,
      [`f.${facetName}`]: `${value},equals`,
      page: '0',
    },
  });
}

async function updateFacet(facetName: string, href: string) {
  if (loadingFacet.value !== null) {
    return;
  }

  loadingFacet.value = facetName;

  try {
    const response = await fetch(href);

    if (!response.ok) {
      const body = await response.text();

      throw new Error(
        `Request failed (${response.status} ${response.statusText}): ${body}`,
      );
    }

    const facet = (await response.json()) as FacetResponse;

    currentFacets.value = currentFacets.value.map((currentFacet) => {
      if (currentFacet.name !== facetName) {
        return currentFacet;
      }

      const values = facet._embedded?.values ?? [];

      return {
        ...currentFacet,
        limit: facet.facetLimit,
        values: values
          .filter(({ label }) => {
            return !props.appliedFilters.some(
              (appliedFilter) =>
                appliedFilter.name === facetName &&
                appliedFilter.label === label,
            );
          })
          .map(({ label, count }) => ({ label, count })),
        prevLink: facet._links?.prev?.href,
        nextLink: facet._links?.next?.href,
      };
    });
  } catch (error) {
    console.error(error);
  } finally {
    loadingFacet.value = null;
  }
}
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="text-[1.25rem] font-semibold text-[#333]">
      {{ t('simple_search_facets_title') }}
    </h3>

    <div class="min-[1160px]:w-70">
      <Accordion type="single" v-slot="{ group }">
        <div class="flex flex-col gap-2">
          <CollapsibleRoot
            v-for="facet in currentFacets"
            :key="facet.name"
            :group="group"
            :value="facet.name"
            class="border border-[#EBEBEB] bg-white data-[state=closed]:rounded-lg data-[state=open]:rounded-t-lg"
            trigger-class="data-[state=open]:rounded-t-lg data-[state=closed]:rounded-lg"
            content-class="border-0"
          >
            <template #trigger>
              <div class="flex h-8 items-center justify-center gap-20 text-start text-[0.9rem]">
                {{ facet.label }}
              </div>
            </template>

            <ul>
              <template v-for="(value, i) in facet.values" :key="value.label">
                <li class="flex items-center justify-between gap-2 p-2">
                  <TextLink
                    :href="getFacetValueHref(facet.name, value.label)"
                    class="line-clamp-2"
                  >
                    {{ value.label }}
                  </TextLink>

                  <div
                    class="flex size-fit items-center justify-center rounded-full bg-yellow-500 px-4"
                  >
                    <p class="pointer-events-none">{{ value.count }}</p>
                  </div>
                </li>

                <DropdownSeparator
                  v-if="i < facet.values.length - 1"
                  class="my-0"
                />
              </template>

              <template
                v-if="
                  facet.prevLink !== undefined ||
                  facet.nextLink !== undefined
                "
              >
                <DropdownSeparator class="my-0" />

                <div class="flex p-2">
                  <Button
                    v-if="facet.prevLink !== undefined"
                    variant="primary"
                    size="sm"
                    :disabled="loadingFacet !== null"
                    @click="updateFacet(facet.name, facet.prevLink!)"
                  >
                    {{ t('search_facet_previous') }}
                  </Button>

                  <Button
                    v-if="facet.nextLink !== undefined"
                    variant="primary"
                    size="sm"
                    class="ml-auto"
                    :disabled="loadingFacet !== null"
                    @click="updateFacet(facet.name, facet.nextLink!)"
                  >
                    {{ t('search_facet_next') }}
                  </Button>
                </div>
              </template>
            </ul>
          </CollapsibleRoot>
        </div>
      </Accordion>
    </div>
  </section>
</template>
