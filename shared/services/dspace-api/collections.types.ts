import type { DSpaceMetadataValue, DSpaceLink } from "~~/shared/services/dspace-api/shared.types";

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
