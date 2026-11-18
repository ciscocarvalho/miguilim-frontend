import { defineEventHandler } from 'h3';
import { findUserClaimedTasks } from '~~/shared/services/dspace-api/workflow/claimedTasks';

export default defineEventHandler(async (event) => {
  const { uuid } = getQuery(event);

  if (uuid === null || uuid === undefined) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing or invalid UUID',
    });
  }

  return await findUserClaimedTasks(event, uuid.toString());
});
