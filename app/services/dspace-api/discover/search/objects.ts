import type { DSpaceDiscoverSearchResponse } from "~/services/dspace-api/discover/shared.types";
import { getAppConfig } from "~/config";

export async function getObjects(
	params?: ConstructorParameters<typeof URLSearchParams>[0]
): Promise<DSpaceDiscoverSearchResponse> {
	const { backendUrl } = await getAppConfig();
	const searchParams = new URLSearchParams(params);

	const response = await fetch(`${backendUrl}/api/discover/search/objects?${searchParams}`);

	if (!response.ok) {
		throw new Error(`Failed to fetch DSpace objects: ${response.status}`);
	}

	return (await response.json()) as DSpaceDiscoverSearchResponse;
}
