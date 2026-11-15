import type { DSpaceItem, DSpaceLink, DSpacePagination, DSpaceSearchPage } from "~~/shared/services/dspace-api/shared.types";

export type DSpaceFacet = {
  label: string;
  count: number;
  authorityKey: string | null;
  type: string;
  uniqueType: string;
  _links: {
    search: DSpaceLink;
  };
};

export type DSpaceSearchFacet = {
  name: string;
  facetType: string;
  facetLimit: number;
  openByDefault: boolean;
  uniqueType: string;
  minValue?: string;
  maxValue?: string;
  page?: DSpacePagination;
  _links: {
    self: DSpaceLink;
    prev?: DSpaceLink;
    next?: DSpaceLink;
  };
  _embedded: {
    values: DSpaceFacet[];
  };
};

export type DSpaceSearchResult<T = DSpaceItem> = {
  _embedded: {
    objects: DSpaceSearchObject<T>[];
  };
  page: DSpaceSearchPage;
  _links: {
    next?: DSpaceLink;
    last?: DSpaceLink;
    self: DSpaceLink;
  };
};

export type DSpaceDiscoverSearchResponse<T = DSpaceItem> = {
  id: null;
  scope: string | null;
  query: string;
  appliedFilters:
    | {
        filter: string;
        operator: string;
        name: string;
        value: string;
        label: string;
      }[]
    | null;
  sort: {
    by: string;
    order: "ASC" | "DESC";
  };
  configuration: string | null;
  type: "discover";
  uniqueType: "discover.discover";
  _links: {
    self: DSpaceLink;
  };
  _embedded: {
    searchResult: DSpaceSearchResult<T>;
    facets: DSpaceSearchFacet[];
  };
};

export type DSpaceSearchObject<T = DSpaceItem> = {
  hitHighlights: Record<string, string[]> | null;
  type: "discover";
  uniqueType: "discover.discover";
  _links: {
    indexableObject: DSpaceLink;
  };
  _embedded: {
    indexableObject: T;
  };
};
