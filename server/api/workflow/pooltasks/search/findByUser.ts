import { defineEventHandler } from 'h3';
import { findUserTasks } from '~~/shared/services/dspace-api/workflow/poolTasks';

export default defineEventHandler(async (event) => {
  const { uuid } = getQuery(event);

  if (uuid === null || uuid === undefined) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing or invalid UUID',
    });
  }

  return await findUserTasks(event, uuid.toString());
});
