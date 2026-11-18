import { defineEventHandler } from 'h3';
import { unclaimUserTask } from '~~/shared/services/dspace-api/workflow/claimedTasks';

export default defineEventHandler(async (event) => {
  let taskIdParam = getRouterParam(event, 'taskId');
  let taskId = taskIdParam === undefined ? undefined : parseInt(taskIdParam);

  if (taskId === undefined || !Number.isSafeInteger(taskId)) {
    throw createError({
      statusCode: 400,
      statusMessage: `Missing or invalid claimed task ID: ${taskId}`,
    });
  }

  return await unclaimUserTask(event, taskId);
})
