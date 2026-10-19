import type { DSpaceCollection } from "~/services/dspace-api/collections.types";
import { getAppConfig } from "~/config";

export async function getCollections(): Promise<DSpaceCollection[]> {
	const { backendUrl } = await getAppConfig();
	const response = await fetch(`${backendUrl}/api/core/collections`);

	if (!response.ok) {
		throw new Error(`Failed to fetch DSpace collections: ${response.status}`);
	}

	return (await response.json())._embedded.collections;
}
