import { defineEventHandler, readBody } from 'h3';
import { getFacet } from '~~/shared/services/dspace-api/discover/facets';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  return await getFacet(body.name, body.params, event);
});
