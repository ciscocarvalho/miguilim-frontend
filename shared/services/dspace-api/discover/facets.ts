import { getAppConfig } from "~~/shared/config";
import { createError } from 'h3';
import type { H3Event } from 'h3';
import { tryClientFetch } from "~~/shared/services/dspace-api/utils";
import type { DSpaceFacet } from "~~/shared/services/dspace-api/types";

export async function getFacet(
	name: string,
	params: ConstructorParameters<typeof URLSearchParams>[0] = {},
	event: H3Event | null,
): Promise<DSpaceFacet[]> {
	if (event === null) {
		return await tryClientFetch(
			'getFacet()',
			'/api/discover/facets',
			{
				method: 'POST',
				body: { name, params },
			}
		);
	}

	const { backendUrl } = await getAppConfig(event);
	let searchParams = new URLSearchParams(params);

	const response = await fetch(`${backendUrl}/api/discover/facets/${name}?${searchParams}`);

	if (!response.ok) {
		throw createError({
			statusCode: response.status,
			statusMessage: `Failed to fetch DSpace facet: ${response.status}`,
		});
	}

	return (await response.json())._embedded.values;
}
