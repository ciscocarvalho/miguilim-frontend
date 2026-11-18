import { getCookie, createError } from 'h3';
import type { H3Event } from 'h3';
import { getAppConfig } from '~~/shared/config';
import { ACCESS_TOKEN_COOKIE } from '~~/shared/constants';
import type { DSpacePoolTaskSearchResult } from '~~/shared/services/dspace-api/types';
import { tryClientFetch } from '~~/shared/services/dspace-api/utils';

export async function findUserTasks(event: H3Event | null, uuid: string): Promise<DSpacePoolTaskSearchResult> {
  const params = new URLSearchParams([
    ['uuid', uuid],
    ['embed', 'workflowitem/submitter'],
    ['embed', 'workflowitem/item'],
    ['embed', 'step'],
  ]);

  if (event === null) {
    return await tryClientFetch(
      'findUserTasks()',
      '/api/workflow/pooltasks/search/findByUser?' + params.toString()
    );
  }

  const { backendUrl } = await getAppConfig(event);
  const url = `${backendUrl}/api/workflow/pooltasks/search/findByUser?${params.toString()}`;
  const accessToken = getCookie(event, ACCESS_TOKEN_COOKIE);

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw createError({
      statusCode: response.status,
      statusMessage: `Failed to find user tasks: ${response.status}`,
    })
  }

  return await response.json();
}
