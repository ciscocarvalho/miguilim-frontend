import { createError, defineEventHandler, getRouterParam } from 'h3';
import { getGroups } from '#shared/services/dspace-api/eperson/epersons/groups';

export default defineEventHandler(async (event) => {
  const epersonUuid = getRouterParam(event, 'epersonUuid');

  if (epersonUuid === undefined) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing eperson UUID',
    });
  }

  return await getGroups(epersonUuid, event);
});
