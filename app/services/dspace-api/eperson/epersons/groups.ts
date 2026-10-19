import { getCookie } from "h3";
import type { H3Event } from "h3";
import type { DSpaceGroup } from "~/services/dspace-api/shared.types";
import { getAppConfig } from "~/config";

export const ACCESS_TOKEN_COOKIE = "dspace-access-token";

export async function getGroups(epersonUuid: string, event: H3Event): Promise<DSpaceGroup[]> {
	const { backendUrl } = await getAppConfig();
	const accessToken = getCookie(event, ACCESS_TOKEN_COOKIE);

	const headers: HeadersInit = {};

	if (accessToken !== undefined) {
		headers.Authorization = `Bearer ${accessToken}`;
	}

	const response = await fetch(`${backendUrl}/api/eperson/epersons/${epersonUuid}/groups`, {
		headers,
	});

	if (!response.ok) {
		throw new Error(`Failed to fetch DSpace groups: ${response.status}`);
	}

	return (await response.json())._embedded.groups;
}
