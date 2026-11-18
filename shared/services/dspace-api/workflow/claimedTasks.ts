import { getCookie, createError } from 'h3';
import type { H3Event } from 'h3';
import { getAppConfig } from '~~/shared/config';
import { ACCESS_TOKEN_COOKIE } from '~~/shared/constants';
import type { DSpaceClaimedTaskSearchResult } from '~~/shared/services/dspace-api/types';
import { tryClientFetch } from '~~/shared/services/dspace-api/utils';
import { getCsrfToken } from '~~/shared/services/dspace-api/authn';

export async function findUserClaimedTasks(event: H3Event | null, uuid: string): Promise<DSpaceClaimedTaskSearchResult> {
  const params = new URLSearchParams([
    ['uuid', uuid],
    ['embed', 'workflowitem/submitter'],
    ['embed', 'step'],
  ]);

  if (event === null) {
    return await tryClientFetch(
      'findUserClaimedTasks()',
      '/api/workflow/claimedtasks/search/findByUser?' + params.toString()
    );
  }

  const { backendUrl } = await getAppConfig(event);
  const url = `${backendUrl}/api/workflow/claimedtasks/search/findByUser?${params.toString()}`;
  const accessToken = getCookie(event, ACCESS_TOKEN_COOKIE);

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw createError({
      statusCode: response.status,
      statusMessage: `Failed to find user claimed tasks: ${response.status}`,
    })
  }

  return await response.json();
}

export async function unclaimUserTask(event: H3Event | null, taskId: number): Promise<void> {
  if (event === null) {
    await tryClientFetch(
      'unclaimUserTask()',
      `/api/workflow/claimedtasks/${taskId}`,
      { method: 'DELETE' },
    );

    return;
  }

  const { backendUrl } = await getAppConfig(event);
  const url = `${backendUrl}/api/workflow/claimedtasks/${taskId}`;
  const accessToken = getCookie(event, ACCESS_TOKEN_COOKIE);
  const csrfToken = await getCsrfToken(event);

  const response = await fetch(url, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'X-XSRF-TOKEN': csrfToken,
      Cookie: `DSPACE-XSRF-COOKIE=${csrfToken}`,
    },
  });

  if (!response.ok) {
    throw createError({
      statusCode: response.status,
      statusMessage: `???: ${response.status}`,
    })
  }
}
