import { getAppConfig } from "~~/shared/config";
import { createError } from 'h3';
import type { H3Event } from 'h3';
import { tryClientFetch } from "~~/shared/services/dspace-api/utils";
import type { DSpaceDiscoverSearchResponse } from "~~/shared/services/dspace-api/types";

export async function getObjects(
	event: H3Event | null,
	params?: ConstructorParameters<typeof URLSearchParams>[0],
): Promise<DSpaceDiscoverSearchResponse> {
	if (event === null) {
		return await tryClientFetch(
			'getObjects()',
			'/api/discover/search/objects',
			{
				method: 'POST',
				body: { params },
			}
		);
	}

	const { backendUrl } = await getAppConfig(event);
	const searchParams = new URLSearchParams(params);

	const response = await fetch(`${backendUrl}/api/discover/search/objects?${searchParams}`);

	if (!response.ok) {
		throw createError({
			statusCode: response.status,
			statusMessage: `Failed to fetch DSpace objects: ${response.status}`,
		});
	}

	return (await response.json()) as DSpaceDiscoverSearchResponse;
}
