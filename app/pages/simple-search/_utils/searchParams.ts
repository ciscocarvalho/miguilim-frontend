const defaultDiscoverSearchParams = {
  page: 0,
  size: 10,
  dsoType: "item",
};

const usedParams = ["page", "query", "scope", "size", "sort"];

export type SearchOptions = {
  query?: string;
  scope?: string;
  page?: number;
  size?: number;
  sort?: string;
  [key: `f.${string}`]: `${string},${string}`;
};

export type ResSearchOptions = {
  query?: string;
  scope?: string;
  page?: number;
  size?: number;
  sort: {
    sortBy?: string;
    sortOrder?: string;
  } | null;
  appliedFilters:
    | {
        filter: string;
        operator: string;
        value: string;
        label: string;
      }[]
    | null;
};

function isSearchOption(candidate: any): candidate is keyof SearchOptions {
  return (
    usedParams.includes(candidate) || (typeof candidate === "string" && candidate.startsWith("f."))
  );
}

export function searchParamsToSearchOptions(searchParams: URLSearchParams): SearchOptions {
  const entries = [...searchParams]
    .filter(([paramName]) => isSearchOption(paramName))
    .map(([paramName, value]) => [
      paramName,
      paramName === "page" || paramName === "size" ? Number(value) : value,
    ]);

  return Object.fromEntries(entries) as SearchOptions;
}

export function searchOptionsToSearchParams(searchOptions: SearchOptions) {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(searchOptions)) {
    searchParams.set(key, String(value));
  }

  return searchParams;
}

/**
 * Resolves multiple sets of DSpace Discovery search parameters into a single
 * parameter object. Later parameter sets override values from earlier ones.
 *
 * @param searchParams - URL search parameters or objects containing Discovery
 * search parameters.
 * @returns The resolved Discovery search parameters.
 */
export function resolveDiscoverSearchOptions(
  ...searchParams: (URLSearchParams | SearchOptions)[]
): SearchOptions {
  return searchParams.reduce((alreadyResolved, toBeResolved) => {
    let newResolved =
      toBeResolved instanceof URLSearchParams
        ? searchParamsToSearchOptions(toBeResolved)
        : toBeResolved;

    return { ...alreadyResolved, ...newResolved };
  }, defaultDiscoverSearchParams) as SearchOptions;
}
