import {
  getAppConfig,
  _setClientAppConfigCache,
  type AppConfig,
} from '~~/shared/config';

/**
 * Initialize the configuration for both server-side and client-side code.
 *
 * During SSR, getConfig() reads the environment-specific config file and
 * validates it. useHydration() serializes the result into Nuxt's page payload,
 * allowing the browser to receive the configuration without making an
 * additional HTTP request.
 *
 * During client hydration, useHydration() passes the transferred configuration
 * to _setClientConfigCache(), which sets the cache for subsequent calls to
 * getConfig() on the client.
 *
 * A full page reload runs the plugin again, so the server reads the config file
 * again and the new page receives the latest configuration. Client-side route
 * navigation does not reload the configuration.
 */
export default defineNuxtPlugin({
  name: 'app-config',
  async setup() {
    const serverConfig = import.meta.server ? await getAppConfig(useRequestEvent()!) : undefined;

    useHydration<'app-config', AppConfig>(
      'app-config',
      () => serverConfig!,
      _setClientAppConfigCache,
    );
  },
});
