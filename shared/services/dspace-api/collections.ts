import type { DSpaceCollection } from "~~/shared/services/dspace-api/collections.types";
import { getAppConfig } from "~~/shared/config";
import { createError } from 'h3';
import type { H3Event } from 'h3';

export async function getCollections(event: H3Event | null): Promise<DSpaceCollection[]> {
	const { backendUrl } = await getAppConfig(event);
	const response = await fetch(`${backendUrl}/api/core/collections`);

	if (!response.ok) {
		throw createError({
			statusCode: response.status,
			statusMessage: `Failed to fetch DSpace collections: ${response.status}`,
		});
	}

	return (await response.json())._embedded.collections;
}
