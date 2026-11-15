import { defineEventHandler, readBody } from 'h3';
import { getObjects } from '~~/shared/services/dspace-api/discover/search/objects';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  return await getObjects(event, body.params);
});
