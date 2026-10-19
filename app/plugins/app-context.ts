import {
  _setAppContextCache,
  getAppContext,
  type AppContext,
} from '~/services/app-context';

export default defineNuxtPlugin({
  name: 'app-context',
  async setup() {
    const appContext = import.meta.server ? await getAppContext() : undefined;

    useHydration<'app-context', AppContext>(
      'app-context',
      () => appContext!,
      _setAppContextCache,
    );
  },
});
