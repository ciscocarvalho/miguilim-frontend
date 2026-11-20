export type DSpaceEPerson = {
  id: string;
  uuid: string;
  name: string;
  handle: string | null;
  metadata: Record<string, DSpaceMetadataValue[]>;
  netid: string | null;
  lastActive: string | null;
  canLogIn: boolean;
  email: string;
  requireCertificate: boolean;
  selfRegistered: boolean;
  type: 'eperson';
  uniqueType: 'eperson.eperson';
  _links: {
    groups: DSpaceLink;
    self: DSpaceLink;
  };
};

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

export type DSpaceAuthStatus = {
  okay: boolean;
  authenticated: boolean;
  type: "status";
  _links?: {
    eperson?: {
      href: string;
    };
  };
  _embedded?: {
    eperson: {
      uuid: string;
      email: string;
      [key: string]: unknown;
    } | null;
    specialGroups?: {
      _embedded?: {
        specialGroups?: unknown[];
      };
    };
  };
};

export type DSpaceCollection = {
  id: string;
  uuid: string;
  name: string;
  handle: string;
  metadata: Record<string, DSpaceMetadataValue[]>;
  archivedItemsCount: number;
  type: "collection";
  uniqueType: "core.collection";
  _links: {
    harvester: DSpaceLink;
    itemtemplate: DSpaceLink;
    license: DSpaceLink;
    logo: DSpaceLink;
    mappedItems: DSpaceLink;
    parentCommunity: DSpaceLink;
    adminGroup: DSpaceLink;
    submittersGroup: DSpaceLink;
    itemReadGroup: DSpaceLink;
    bitstreamReadGroup: DSpaceLink;
    self: DSpaceLink;
    workflowGroups: {
      href: string;
      name: "reviewer" | "editor" | "finaleditor";
    }[];
  };
};

export type DSpaceSpecialGroup = {
  id: string;
  uuid: string;
  name: string;
};

export type DSpaceMetadataValue = {
  value: string;
  language: string | null;
  authority: string | null;
  confidence: number;
  place: number;
};

export type DSpaceLink = {
  href: string;
};

export type DSpaceItem = {
  id: string;
  uuid: string;
  name: string;
  handle: string;
  metadata: Record<string, DSpaceMetadataValue[]>;
  inArchive: boolean;
  discoverable: boolean;
  withdrawn: boolean;
  lastModified: string;
  entityType: string | null;
  type: "item";
  uniqueType: "core.item";
  _embedded?: {
    owningCollection?: DSpaceCollection;
  };
  _links: Record<string, DSpaceLink>;
};

export type DSpacePagination = {
  number: number;
  size: number;
  totalPages?: number;
  totalElements?: number;
};

export type DSpaceSearchPage = DSpacePagination & {
  totalPages: number;
  totalElements: number;
};

export type DSpaceGroup = {
  id: string;
  uuid: string;
  name: string;
  handle: string | null;
  metadata: Record<string, DSpaceMetadataValue[]>;
  permanent: boolean;
  type: "group";
};

export type DSpaceWorkflowItem = {
  id: number;
  errors: {
    message: string;
    paths: string[];
  }[];
  lastModified: string;
  sections: {
    license: {
      url: string | null;
      acceptanceDate: string | null;
      granted: boolean;
    };
    upload: {
      primary: unknown | null;
      files: unknown[];
    };
    collection: string;
    traditionalpageone: Record<string, DSpaceMetadataValue[]>;
    traditionalpagetwo: Record<string, DSpaceMetadataValue[]>;
  };
  type: 'workflowitem';
  uniqueType: 'workflow.workflowitem';
  _links: {
    step: DSpaceLink;
    submitter: DSpaceLink;
    item: DSpaceLink;
    collection: DSpaceLink;
    submissionDefinition: DSpaceLink;
    self: DSpaceLink;
  };
  _embedded: {
    item: {
      metadata: Record<string, unknown>;
    };
    submitter: DSpaceEPerson;
    submissionDefinition: {
      id: string;
      name: string;
      type: 'submissiondefinition';
      uniqueType: 'config.submissiondefinition';
      isDefault: boolean;
      _links: {
        collections: DSpaceLink;
        sections: DSpaceLink;
        self: DSpaceLink;
      };
    };
  };
};

export type DSpaceWorkflowStep = {
  id: string;
  type: 'workflowstep';
  uniqueType: 'config.workflowstep';
};

export type DSpacePoolTask = {
  id: number;
  action: 'claimaction';
  type: 'pooltask';
  uniqueType: 'workflow.pooltask';
  _links: {
    step: DSpaceLink;
    eperson: DSpaceLink;
    group: DSpaceLink;
    workflowitem: DSpaceLink;
    self: DSpaceLink;
  };
  _embedded: {
    eperson: null;
    step: DSpaceWorkflowStep;
    group: {
      id: string;
      uuid: string;
      name: string;
      handle: string | null;
      metadata: Record<string, unknown>;
      permanent: boolean;
      type: 'group';
      uniqueType: 'eperson.group';
      _links: {
        subgroups: DSpaceLink;
        epersons: DSpaceLink;
        object: DSpaceLink;
        self: DSpaceLink;
      };
    };
    workflowitem: DSpaceWorkflowItem;
  };
};

export type DSpacePoolTaskSearchResult = {
  _embedded: {
    pooltasks: DSpacePoolTask[];
  };
  _links: {
    self: DSpaceLink;
  };
  page: {
    size: number;
    totalElements: number;
    totalPages: number;
    number: number;
  };
};

export type DSpaceClaimedTask = {
  id: number;
  type: 'claimedtask';
  uniqueType?: string;
  _links: {
    self: DSpaceLink;
    step: DSpaceLink;
    action: DSpaceLink;
    workflowitem: DSpaceLink;
    owner: DSpaceLink;
  };
  _embedded: {
    step: DSpacePoolTask['_embedded']['step'];
    workflowitem: DSpacePoolTask['_embedded']['workflowitem'];
    owner?: DSpacePoolTask['_embedded']['eperson'];
  };
};

export type DSpaceClaimedTaskSearchResult = {
  _embedded?: {
    claimedtasks: DSpaceClaimedTask[];
  };
  _links: {
    self: DSpaceLink;
  };
  page: {
    size: number;
    totalElements: number;
    totalPages: number;
    number: number;
  };
};

export type JsonPrimitive = string | number | boolean | null;

export type JsonNode = JsonPrimitive | JsonNode[] | { [key: string]: JsonNode };

export type JsonRoot = { [key: string]: JsonNode };
