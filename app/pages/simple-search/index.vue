<script setup lang="ts">
import { stringify } from 'csv-stringify/browser/esm/sync';
import { getAppContext } from '~/services/app-context';
import { getSearchResult } from '~/pages/simple-search/_utils/search';
import { omit, pick } from '~/pages/simple-search/_utils/object';
import {
  resolveDiscoverSearchOptions,
  searchOptionsToSearchParams,
  searchParamsToSearchOptions,
} from '~/pages/simple-search/_utils/searchParams';
import FacetsSidebar from '~/pages/simple-search/_components/FacetsSidebar.vue';
import Pagination from '~/pages/simple-search/_components/Pagination.vue';
import ResultCard from '~/pages/simple-search/_components/ResultCard.vue';
import SearchFilters from '~/pages/simple-search/_components/SearchFilters.vue';
import SearchSelect from '~/pages/simple-search/_components/SearchSelect.vue';

type SelectOption = { value: any; name: string };

const { t, te, locale } = useI18n();
const route = useRoute();
const router = useRouter();
const appContext = await getAppContext();

const searchParams = computed(() => {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(route.query)) {
    for (const entry of Array.isArray(value) ? value : [value]) {
      params.append(key, entry ?? '');
    }
  }

  return params;
});

const { data: searchResult } = await useAsyncData(
  'simple-search',
  () => getSearchResult(useRequestEvent() ?? null, searchParams.value),
  { watch: [searchParams] },
);

const items = computed(() => searchResult.value?.items ?? []);
const paginationPage = computed(() => searchResult.value?.page);
const sort = computed(() => searchResult.value?.sort);
const query = computed(() => searchResult.value?.query);
const scope = computed(() => searchResult.value?.scope);

const pageSizeOptions: SelectOption[] = Array.from(
  { length: 20 },
  (_, index) => {
    const value = (index + 1) * 5;
    return { name: value.toString(), value };
  },
);

const sortByOptions: SelectOption[] = [
  { value: 'score', name: t('search_sort_by_relevance') },
  { value: 'dc.date.accessioned', name: t('search_sort_by_accession_date') },
  { value: 'dc.title', name: t('search_sort_by_title') },
];

const sortOrderOptions: SelectOption[] = [
  { value: 'ASC', name: t('search_sort_order_ascending') },
  { value: 'DESC', name: t('search_sort_order_descending') },
];

const loadingExport = ref(false);
const loadingUpdate = ref(false);

const searchOptions = reactive({
  size: paginationPage.value?.size ?? 20,
  sort: (() => {
    const { by, order } = sort.value ?? {};
    return [by, order].filter((value) => value !== undefined).join(',');
  })(),
});

const defaultSortBy = 'score';
const defaultSortOrder = 'DESC';

const sortBy = computed({
  get() {
    const [by] = searchOptions.sort.split(',');
    return by || defaultSortBy;
  },
  set(by: string) {
    searchOptions.sort = [by, sortOrder.value].join(',');
  },
});

const sortOrder = computed({
  get() {
    const [, order] = searchOptions.sort.split(',');
    return order || defaultSortOrder;
  },
  set(order: string) {
    searchOptions.sort = [sortBy.value, order].join(',');
  },
});

watch(searchResult, (result) => {
  if (result === undefined) {
    return;
  }

  searchOptions.size = result.page.size;

  const { by, order } = result.sort ?? {};
  searchOptions.sort = [by, order]
    .filter((value) => value !== undefined)
    .join(',');
});

async function updateSearch() {
  loadingUpdate.value = true;

  try {
    const resolvedOptions = {
      ...resolveDiscoverSearchOptions(searchParams.value),
      ...pick(searchOptions, 'size', 'sort'),
    };

    const params = searchOptionsToSearchParams(
      omit(resolvedOptions, 'page'),
    );

    await router.push(`${route.path}?${params}`);
  } finally {
    loadingUpdate.value = false;
  }
}

const columns = [
  'id',
  'collection',
  'dc.contributor.editor[pt_BR]',
  'dc.contributor.publishingresponsable[pt_BR]',
  'dc.date.accessioned[pt_BR]',
  'dc.date.available[pt_BR]',
  'dc.date.endyear[pt_BR]',
  'dc.date.startyear[pt_BR]',
  'dc.date.update[pt_BR]',
  'dc.date.updatestatus[pt_BR]',
  'dc.description.abstract[pt_BR]',
  'dc.description.apc[pt_BR]',
  'dc.description.bibliographicreference[pt_BR]',
  'dc.description.cep[pt_BR]',
  'dc.description.city[pt_BR]',
  'dc.description.codeofethics[pt_BR]',
  'dc.description.digitalpreservation[pt_BR]',
  'dc.description.modalityofpublication[pt_BR]',
  'dc.description.peerreview[pt_BR]',
  'dc.description.peerreviewdocuments[pt_BR]',
  'dc.description.peerreviewexternality[pt_BR]',
  'dc.description.periodicity[pt_BR]',
  'dc.description.phone[pt_BR]',
  'dc.description.plagiarismdetection[pt_BR]',
  'dc.description.provenance[en]',
  'dc.description.publicationfees[pt_BR]',
  'dc.description.qualisarea2017-2020[pt_BR]',
  'dc.description.qualisarea2021-2024[pt_BR]',
  'dc.description.qualisclassification2017-2020[pt_BR]',
  'dc.description.qualisclassification2021-2024[pt_BR]',
  'dc.description.referenceguidelines[pt_BR]',
  'dc.description.region[pt_BR]',
  'dc.description.reviewerspublication[pt_BR]',
  'dc.description.reviewerstypeofpublication[pt_BR]',
  'dc.description.situation[pt_BR]',
  'dc.description.socialnetworks[pt_BR]',
  'dc.description.software[pt_BR]',
  'dc.description.state[pt_BR]',
  'dc.description.submissionfees[pt_BR]',
  'dc.description.timepublication[pt_BR]',
  'dc.identifier.abecbrasil[pt_BR]',
  'dc.identifier.diamondjournalseal[pt_BR]',
  'dc.identifier.editor[pt_BR]',
  'dc.identifier.email[pt_BR]',
  'dc.identifier.h5index[pt_BR]',
  'dc.identifier.interoperabilityprotocol[pt_BR]',
  'dc.identifier.issn[pt_BR]',
  'dc.identifier.issnl[pt_BR]',
  'dc.identifier.journalsportaluri[pt_BR]',
  'dc.identifier.openscienceseal[pt_BR]',
  'dc.identifier.persistentidentifier[pt_BR]',
  'dc.identifier.publisher[pt_BR]',
  'dc.identifier.recordcompleteness[pt_BR]',
  'dc.identifier.thermometer[pt_BR]',
  'dc.identifier.uri[pt_BR]',
  'dc.identifier.url[pt_BR]',
  'dc.language[pt_BR]',
  'dc.publisher.legalnature[pt_BR]',
  'dc.publisher.name[pt_BR]',
  'dc.publisher.subordinate[pt_BR]',
  'dc.relation.diadorim[pt_BR]',
  'dc.relation.doaj[pt_BR]',
  'dc.relation.googlescholar[pt_BR]',
  'dc.relation.haspart[pt_BR]',
  'dc.relation.informationservices[pt_BR]',
  'dc.relation.ispartof[pt_BR]',
  'dc.relation.latindex[pt_BR]',
  'dc.relation.oasisbr[pt_BR]',
  'dc.relation.openalex[pt_BR]',
  'dc.relation.redalyc[pt_BR]',
  'dc.relation.scielo[pt_BR]',
  'dc.relation.scopus[pt_BR]',
  'dc.rights.access[pt_BR]',
  'dc.rights.authorpostprint[pt_BR]',
  'dc.rights.copyrightholders[pt_BR]',
  'dc.rights.creativecommons[pt_BR]',
  'dc.rights.embargedtime[pt_BR]',
  'dc.rights.journalpostprint[pt_BR]',
  'dc.rights.preprint[pt_BR]',
  'dc.rights.preprintsubmission[pt_BR]',
  'dc.rights.researchdata[pt_BR]',
  'dc.rights.sealcolor[pt_BR]',
  'dc.rights.time[pt_BR]',
  'dc.subject.cnpq[pt_BR]',
  'dc.subject.keywords[pt_BR]',
  'dc.title.abbreviated[pt_BR]',
  'dc.title.later[pt_BR]',
  'dc.title.other[pt_BR]',
  'dc.title.previous[pt_BR]',
  'dc.title.proper[pt_BR]',
  'dc.title[pt_BR]',
];

function getMetadataValue(
  metadata: Record<string, { value: string; language?: string }[]>,
  column: string,
) {
  const match = column.match(/^(.*)\[([^\]]+)\]$/);

  if (!match) {
    return '';
  }

  const [, field, language] = match;

  return (
    metadata[field!]
      ?.filter((value) => value.language === language)
      .map((value) => value.value)
      .join('||') ?? ''
  );
}

async function exportCsv() {
  loadingExport.value = true;

  try {
    const options = searchParamsToSearchOptions(searchParams.value);
    const exportOptions = { ...options, size: 100 };

    const fetchNewResults = async (pageNumber: number) => {
      const params = searchOptionsToSearchParams({
        ...exportOptions,
        page: pageNumber,
      });

      return await getSearchResult(useRequestEvent() ?? null, params);
    };

    const { items: firstItems, page: firstPage } =
      await fetchNewResults(0);

    let allItems = [...firstItems];

    if (firstPage.totalPages > 1) {
      const concurrency = 5;
      const results = [];

      for (
        let firstPageNumber = 1;
        firstPageNumber < firstPage.totalPages;
        firstPageNumber += concurrency
      ) {
        const batchSize = Math.min(
          concurrency,
          firstPage.totalPages - firstPageNumber,
        );

        const batch = await Promise.all(
          Array.from({ length: batchSize }, (_, index) =>
            fetchNewResults(firstPageNumber + index),
          ),
        );

        results.push(...batch);
      }

      allItems = [
        ...allItems,
        ...results.flatMap(({ items }) => items),
      ];
    }

    const records = allItems.map(
      (item) => {
        const { id, metadata, _embedded } = item;
        const owningCollection = _embedded!.owningCollection!;

        const record: Record<string, string> = {
          id,
          collection: owningCollection?.handle ?? '',
        };

        for (const column of columns.slice(2)) {
          record[column] = getMetadataValue(metadata as any, column);
        }

        return record;
      },
    );

    const csv = stringify(records, {
      header: true,
      bom: true,
      columns,
      escape_formulas: true,
    });

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = t('simple_search_export_filename');
    link.click();

    URL.revokeObjectURL(url);
  } finally {
    loadingExport.value = false;
  }
}

const facetsToUse = [
  'endyear',
  'startyear',
  'qualisarea2017_2020',
  'qualisarea2021_2024',
  'cnpq',
  'abecbrasil',
  'qualisclassification2017_2020',
  'qualisclassification2021_2024',
  'codeofethics',
  'state',
  'researchdata',
  'language',
  'name',
  'commons',
  'peerreview',
  'modalityofpublication',
  'publisherlegalnature',
  'referenceguidelines',
  'keywords',
  'descriptionsocialnetworks',
  'region',
  'sealcolor',
  'openscienceseal',
  'access',
  'publicationfees',
  'software',
  'situation',
  'informationservices',
  'diamondjournalseal',
];

const facets = computed(() => {
  const collator = new Intl.Collator(locale.value, {
    sensitivity: 'base',
  });

  return (searchResult.value?.facets ?? [])
    .filter(({ name }) => facetsToUse.includes(name))
    .map(({ name, facetLimit, _embedded: { values }, _links }) => {
      const key = `search_facet_${name}`;

      return {
        name,
        limit: facetLimit,
        label: te(key) ? t(key) : name,
        prevLink: _links.prev?.href,
        nextLink: _links.next?.href,
        values: values
          .filter(({ label }) => {
            const appliedFilters = searchResult.value?.appliedFilters;

            return !(
              appliedFilters?.some(
                (appliedFilter) =>
                  appliedFilter.name === name &&
                  appliedFilter.label === label,
              ) ?? false
            );
          })
          .map(({ label, count }) => ({ label, count })),
      };
    })
    .toSorted((a, b) => collator.compare(a.label, b.label))
    .filter(({ values }) => values.length !== 0);
});

useHead({
  title: () => t('simple_search_title'),
});
</script>

<template>
  <div class="flex flex-col-reverse gap-8 min-[1160px]:flex-row">
    <FacetsSidebar
    :facets="facets ?? []"
    :applied-filters="searchResult?.appliedFilters ?? []"
    />

    <div class="flex flex-col gap-8 overflow-x-hidden">
      <div class="flex w-full flex-col gap-4 [&>div]:border [&>div]:border-[#f0f0f0]">
        <h3 class="text-[1.25rem] font-semibold text-[#333]">
          {{ t('simple_search_filters_title') }}
        </h3>

        <SearchFilters
          :key="route.fullPath"
          :initial-search-options="{
            scope: scope ?? '',
            query: query ?? '',
          }"
          :scope-options="[
            { value: '', text: t('simple_search_scope_all') },
            {
              value: appContext.notable.collections.portals.id,
              text: t('simple_search_scope_portals'),
            },
            {
              value: appContext.notable.collections.journals.id,
              text: t('simple_search_scope_journals'),
            },
          ]"
          :operator-options="[
            { value: 'contains', text: t('search_filter_type_contains') },
            { value: 'equals', text: t('search_filter_type_equals') },
            { value: 'authority', text: t('search_filter_type_authority') },
            { value: 'notequals', text: t('search_filter_type_not_equals') },
            { value: 'notcontains', text: t('search_filter_type_not_contains') },
            { value: 'notauthority', text: t('search_filter_type_not_authority') },
          ]"
          :value-options="[
            { value: 'endyear', text: t('metadata_dc_date_endyear') },
            { value: 'startyear', text: t('metadata_dc_date_startyear') },
            { value: 'qualisarea2017_2020', text: t('metadata_dc_description_qualisarea2017_2020') },
            { value: 'qualisarea2021_2024', text: t('metadata_dc_description_qualisarea2021_2024') },
            { value: 'cnpq', text: t('metadata_dc_subject_cnpq') },
            { value: 'abecbrasil', text: t('metadata_dc_description_abecbrasil') },
            { value: 'city', text: t('metadata_dc_description_city') },
            { value: 'qualisclassification2017_2020', text: t('metadata_dc_description_qualisclassification2017_2020') },
            { value: 'qualisclassification2021_2024', text: t('metadata_dc_description_qualisclassification2021_2024') },
            { value: 'codeofethics', text: t('metadata_dc_description_codeofethics') },
            { value: 'cep', text: t('metadata_dc_description_cep') },
            { value: 'update', text: t('metadata_dc_date_update') },
            { value: 'abstract', text: t('metadata_dc_description_abstract') },
            { value: 'peerreviewdocuments', text: t('metadata_dc_description_peerreviewdocuments') },
            { value: 'editor', text: t('metadata_dc_contributor_editor') },
            { value: 'email', text: t('metadata_dc_identifier_email') },
            { value: 'state', text: t('metadata_dc_description_state') },
            { value: 'digitalpreservation', text: t('metadata_dc_description_digitalpreservation') },
            { value: 'researchdata', text: t('metadata_dc_description_researchdata') },
            { value: 'peerreviewexternality', text: t('metadata_dc_description_peerreviewexternality') },
            { value: 'reviewerstypeofpublication', text: t('metadata_dc_description_reviewerstypeofpublication') },
            { value: 'identifiereditor', text: t('metadata_dc_description_identifiereditor') },
            { value: 'persistentidentifier', text: t('metadata_dc_identifier_persistentidentifier') },
            { value: 'language', text: t('metadata_dc_language') },
            { value: 'name', text: t('metadata_dc_publisher_name') },
            { value: 'issn', text: t('metadata_dc_identifier_issn') },
            { value: 'issnl', text: t('metadata_dc_identifier_issnl') },
            { value: 'commons', text: t('metadata_dc_description_commons') },
            { value: 'editorialboardmonthofpublication', text: t('metadata_dc_description_editorialboardmonthofpublication') },
            { value: 'monthofpublication', text: t('metadata_dc_description_monthofpublication') },
            { value: 'peerreview', text: t('metadata_dc_description_peerreview') },
            { value: 'modalityofpublication', text: t('metadata_dc_description_modalityofpublication') },
            { value: 'publisherlegalnature', text: t('metadata_dc_publisherlegalnature') },
            { value: 'subordinate', text: t('metadata_dc_description_subordinate') },
            { value: 'other', text: t('metadata_dc_title_other') },
            { value: 'referenceguidelines', text: t('metadata_dc_description_referenceguidelines') },
            { value: 'keywords', text: t('metadata_dc_subject_keywords') },
            { value: 'editorialboardperiodicity', text: t('metadata_dc_description_editorialboardperiodicity') },
            { value: 'reviewersperiodicityofpublication', text: t('metadata_dc_description_reviewersperiodicityofpublication') },
            { value: 'periodicity', text: t('metadata_dc_description_periodicity') },
            { value: 'embargedtime', text: t('metadata_dc_description_embargedtime') },
            { value: 'authorpostprint', text: t('metadata_dc_description_authorpostprint') },
            { value: 'journalpostprint', text: t('metadata_dc_description_journalpostprint') },
            { value: 'preprint', text: t('metadata_dc_description_preprint') },
            { value: 'preprintsubmission', text: t('metadata_dc_description_preprintsubmission') },
            { value: 'plagiarismdetection', text: t('metadata_dc_description_plagiarismdetection') },
            { value: 'thermometer', text: t('metadata_dc_identifier_thermometer') },
            { value: 'journalsportaluri', text: t('metadata_dc_identifier_journalsportaluri') },
            { value: 'time', text: t('metadata_dc_description_time') },
            { value: 'interoperabilityprotocol', text: t('metadata_dc_description_interoperabilityprotocol') },
            { value: 'reviewerspublication', text: t('metadata_dc_description_reviewerspublication') },
            { value: 'descriptionsocialnetworks', text: t('metadata_dc_description_descriptionsocialnetworks') },
            { value: 'region', text: t('metadata_dc_description_region') },
            { value: 'publishingresponsable', text: t('metadata_dc_description_publishingresponsable') },
            { value: 'oasisbr', text: t('metadata_dc_identifier_oasisbr') },
            { value: 'openaccessseal', text: t('metadata_dc_identifier_openaccessseal') },
            { value: 'sealcolor', text: t('metadata_dc_identifier_sealcolor') },
            { value: 'openscienceseal', text: t('metadata_dc_identifier_openscienceseal') },
            { value: 'diamondjournalseal', text: t('metadata_dc_identifier_diamondjournalseal') },
            { value: 'informationservices', text: t('metadata_dc_relation_informationservices') },
            { value: 'situation', text: t('metadata_dc_description_situation') },
            { value: 'software', text: t('metadata_dc_description_software') },
            { value: 'updatestatus', text: t('metadata_dc_description_updatestatus') },
            { value: 'apc', text: t('metadata_dc_identifier_apc') },
            { value: 'submissionfees', text: t('metadata_dc_identifier_submissionfees') },
            { value: 'publicationfees', text: t('metadata_dc_identifier_publicationfees') },
            { value: 'phone', text: t('metadata_dc_identifier_phone') },
            { value: 'timepublication', text: t('metadata_dc_description_timepublication') },
            { value: 'access', text: t('metadata_dc_description_access') },
            { value: 'title', text: t('metadata_dc_title') },
            { value: 'abbreviated', text: t('metadata_dc_title_abbreviated') },
            { value: 'previous', text: t('metadata_dc_title_previous') },
            { value: 'later', text: t('metadata_dc_title_later') },
            { value: 'proper', text: t('metadata_dc_title_proper') },
            { value: 'url', text: t('metadata_dc_identifier_url') },
          ]"
        />

        <div
          class="flex justify-between gap-2 rounded-xl bg-white p-4 max-[1160px]:flex-col min-[1160px]:items-end"
        >
          <div class="flex justify-between gap-2 max-[1160px]:flex-col min-[1160px]:items-end">
            <div>
              <label class="font-semibold text-nowrap" for="searchpagesize-selector">
                {{ t('simple_search_filters_results_per_page') }}
              </label>

              <SearchSelect
                id="searchpagesize-selector"
                :model-value="String(searchOptions.size)"
                @update:model-value="searchOptions.size = Number($event)"
              >
                <option
                  v-for="option in pageSizeOptions"
                  :key="option.value"
                  :value="option.value"
                >
                  {{ option.name }}
                </option>
              </SearchSelect>
            </div>

            <div>
              <label class="font-semibold text-nowrap" for="sortby-selector">
                {{ t('simple_search_filters_sort_by') }}
              </label>

              <SearchSelect
                id="sortby-selector"
                v-model="sortBy"
              >
                <option
                  v-for="option in sortByOptions"
                  :key="option.value"
                  :value="option.value"
                >
                  {{ option.name }}
                </option>
              </SearchSelect>
            </div>

            <div>
              <label class="font-semibold text-nowrap" for="sortorder-selector">
                {{ t('simple_search_filters_sort_order') }}
              </label>

              <SearchSelect
                id="sortorder-selector"
                v-model="sortOrder"
              >
                <option
                  v-for="option in sortOrderOptions"
                  :key="option.value"
                  :value="option.value"
                >
                  {{ option.name }}
                </option>
              </SearchSelect>
            </div>
          </div>

          <div class="flex gap-2">
            <Button
              variant="ghost"
              :loading="loadingUpdate"
              size="sm"
              class="flex-1 text-nowrap"
              @click="updateSearch"
            >
              {{ t('simple_search_filters_update') }}
            </Button>

            <Button
              variant="primary"
              size="sm"
              class="flex-1 text-nowrap"
              :loading="loadingExport"
              @click="exportCsv"
            >
              {{ t('simple_search_filters_export_csv') }}
            </Button>
          </div>
        </div>
      </div>

      <template v-if="items.length > 0">
        <Pagination
          :number="paginationPage!.number"
          :total-elements="paginationPage!.totalElements"
          :size="paginationPage!.size"
          :total-pages="paginationPage!.totalPages"
        />

        <div class="flex flex-col gap-2">
          <ResultCard
            v-for="item in items"
            :key="item.id"
            :title="item.name"
            :institution-name="item.metadata['dc.publisher.name']?.[0]?.value"
            :collection-id="item!._embedded!.owningCollection!.id"
            :issn="item.metadata['dc.identifier.issn']?.[0]?.value"
            :registered-at="item.metadata['dc.date.available']?.[0]?.value"
            :updated-at="item.metadata['dc.date.update']?.[0]?.value"
            :handle="item.handle"
          />
        </div>

        <Pagination
          :number="paginationPage!.number"
          :total-elements="paginationPage!.totalElements"
          :size="paginationPage!.size"
          :total-pages="paginationPage!.totalPages"
        />
      </template>

      <div
        v-else
        class="mt-10 flex items-center justify-center"
      >
        <h2 class="text-[2rem]">
          <Title :text="t('simple_search_no_results')" />
        </h2>
      </div>
    </div>
  </div>
</template>
