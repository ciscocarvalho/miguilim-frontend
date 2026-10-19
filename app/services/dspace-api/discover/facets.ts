import type { DSpaceFacet } from "~/services/dspace-api/discover/shared.types";
import { getAppConfig } from "~/config";

export async function getFacet(
	name: string,
	params: ConstructorParameters<typeof URLSearchParams>[0] = {}
): Promise<DSpaceFacet[]> {
	const { backendUrl } = await getAppConfig();
	let searchParams = new URLSearchParams(params);

	const response = await fetch(`${backendUrl}/api/discover/facets/${name}?${searchParams}`);

	if (!response.ok) {
		throw new Error(`Failed to fetch DSpace facet: ${response.status}`);
	}

	return (await response.json())._embedded.values;
}
