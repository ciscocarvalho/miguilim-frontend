import { getObjects } from "~~/shared/services/dspace-api/discover/search/objects";
import { resolveDiscoverSearchOptions } from "~/pages/simple-search/_utils/searchParams";
import type { H3Event } from 'h3';

export async function getSearchResult(
  event: H3Event | null,
  searchParams: URLSearchParams
) {
  const discoverSearchOptions = resolveDiscoverSearchOptions(searchParams, {
    embed: "owningCollection",
  } as any);
  const searchResponse = await getObjects(
    event,
    discoverSearchOptions as Record<string, string>
  );
  const items = searchResponse._embedded.searchResult._embedded.objects.map(
    ({ _embedded }) => _embedded.indexableObject
  );
  const page = searchResponse._embedded.searchResult.page;
  const facets = searchResponse._embedded.facets;
  const { appliedFilters, query, scope, sort } = searchResponse;

  return {
    appliedFilters,
    facets,
    items,
    page,
    query,
    scope,
    sort,
  };
}
