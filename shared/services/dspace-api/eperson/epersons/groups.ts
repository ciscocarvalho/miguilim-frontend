import { createError , getCookie } from "h3";
import type { H3Event } from "h3";
import type { DSpaceGroup } from "~~/shared/services/dspace-api/shared.types";
import { getAppConfig } from "~~/shared/config";
import { ACCESS_TOKEN_COOKIE } from "~~/shared/constants";

export async function getGroups(epersonUuid: string, event: H3Event | null): Promise<DSpaceGroup[]> {
	if (event === null) {
		if (import.meta.nitro === true) {
			throw new Error('getGroups() requires an H3Event when running in Nitro');
		}

		return await $fetch(
			`/api/eperson/epersons/${encodeURIComponent(epersonUuid)}/groups`,
		);
	}

	const { backendUrl } = await getAppConfig(event);
	const accessToken = getCookie(event, ACCESS_TOKEN_COOKIE);

	const headers: HeadersInit = {};

	if (accessToken !== undefined) {
		headers.Authorization = `Bearer ${accessToken}`;
	}

	const response = await fetch(`${backendUrl}/api/eperson/epersons/${epersonUuid}/groups`, {
		headers,
	});

	if (!response.ok) {
		throw createError({
			statusCode: response.status,
			statusMessage: `Failed to fetch DSpace groups: ${response.status}`,
		});
	}

	return (await response.json())._embedded.groups;
}
