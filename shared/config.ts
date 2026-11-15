import type { H3Event } from 'h3';
import { z } from 'zod';

export const appConfigSchema = z.strictObject({
  backendUrl: z.url().describe('Base URL of the DSpace backend.'),
  siteName: z.string().describe('Website name used in SEO metadata.').default('Miguilim'),
  showTodoPage: z
    .boolean()
    .describe(
      'Show a placeholder for unimplemented routes. Useful for suppressing router warnings. Only applicable in development. Changes require restarting the Nuxt server.',
    )
    .default(false),
});

export type AppConfig = z.infer<typeof appConfigSchema>

const APP_CONFIG_CACHE_KEY = 'appConfigPromise';

let clientCache: AppConfig | undefined;

/**
 * Reads and validates the environment-specific configuration file.
 *
 * Use this function when configuration is needed outside the application
 * request lifecycle, such as in `nuxt.config.ts`.
 *
 * For application runtime code, use `getAppConfig()` instead.
 *
 * @throws If the environment is unsupported, the file cannot be read, the JSON
 * is invalid, or the configuration fails validation.
 */
export async function readAppConfig(): Promise<AppConfig> {
  const { readFile } = await import('node:fs/promises');
  const { resolve } = await import('node:path');

  const environment = process.env.NODE_ENV ?? 'development';

  if (environment !== 'development' && environment !== 'production') {
    throw new Error(`Unsupported configuration environment: ${environment}`);
  }

  const path = resolve(process.cwd(), 'config', `${environment}.json`);

  const contents = await readFile(path, 'utf8');
  const parsed: unknown = JSON.parse(contents);

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error(`Configuration must be a JSON object: ${path}`);
  }

  const config: Record<string, unknown> = { ...parsed };
  delete config['$schema'];

  return appConfigSchema.parse(config);
}

async function getAppConfigInServer(event: H3Event | null): Promise<AppConfig> {
  if (event === null) {
    throw new Error('Cannot get app config without an active server request');
  }

  let configPromise = event.context[APP_CONFIG_CACHE_KEY] as Promise<AppConfig> | undefined;

  if (!configPromise) {
    configPromise = readAppConfig();
    event.context[APP_CONFIG_CACHE_KEY] = configPromise;
  }

  try {
    return await configPromise;
  } catch (error) {
    // check cache again to prevent race conditions in concurrent promises
    if (event.context[APP_CONFIG_CACHE_KEY] === configPromise) {
      delete event.context[APP_CONFIG_CACHE_KEY];
    }

    throw error;
  }
}

async function getAppConfigInClient() {
  if (!clientCache) {
    throw new Error('Configuration cache has not been initialized');
  }

  return clientCache;
}

/**
 * Gets the application configuration. On the server, reads and validates the
 * configuration file. In the browser, returns the configuration received
 * from the server.
 */
export async function getAppConfig(event: H3Event | null): Promise<AppConfig> {
  return import.meta.server
    ? await getAppConfigInServer(event)
    : await getAppConfigInClient();
}

/**
 * INTERNAL: used by the app-config plugin to initialize or refresh the client
 * cache. Do not use it otherwise.
 */
export function _setClientAppConfigCache(config: AppConfig): void {
  clientCache = appConfigSchema.parse(config);
}
