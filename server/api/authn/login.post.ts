import { defineEventHandler, readBody } from 'h3';
import { login } from '~~/shared/services/dspace-api/authn';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  return await login({ event, ...body });
});
