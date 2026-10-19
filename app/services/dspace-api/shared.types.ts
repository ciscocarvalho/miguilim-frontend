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

export type JsonPrimitive = string | number | boolean | null;

export type JsonNode = JsonPrimitive | JsonNode[] | { [key: string]: JsonNode };

export type JsonRoot = { [key: string]: JsonNode };
