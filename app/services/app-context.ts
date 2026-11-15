import { getAuthStatus } from "~~/shared/services/dspace-api/authn";
import type { DSpaceAuthStatus } from "~~/shared/services/dspace-api/authn.types";
import { getCollections } from "~~/shared/services/dspace-api/collections";
import type { DSpaceCollection } from "~~/shared/services/dspace-api/collections.types";
import { getGroups } from "~~/shared/services/dspace-api/eperson/epersons/groups";

let clientCache: AppContext | undefined;

const APP_CONTEXT_CACHE_KEY = "miguilimAppContextPromise";

export type AppContext = {
  currentUser?: {
    authStatus: DSpaceAuthStatus;
    id: string;
    uuid: string;
    email: string;
    isAdministrator: boolean;
  };
  collections: DSpaceCollection[];
  notable: {
    collections: {
      journals: DSpaceCollection;
      portals: DSpaceCollection;
    };
  };
};

async function fetchAppContext(): Promise<AppContext> {
  const event = useRequestEvent();

  if (event === undefined) {
    throw new Error("Cannot fetch app context without an active server request");
  }

  const [authStatus, collections] = await Promise.all(
    [getAuthStatus(event), getCollections(event)],
  );

  const journals = collections.find((coll) => {
    return coll.id === "71ae83b9-c04a-465e-9631-61ee0cf653d4";
  });

  const portals = collections.find((coll) => {
    return coll.id === "50f4569d-dc8f-4cc0-a403-028f3eef15b5";
  });

  if (journals === undefined || portals === undefined) {
    throw new Error("Required Miguilim collections were not found");
  }

  const eperson = authStatus._embedded?.eperson ?? null;

  let isAdministrator = false;

  if (eperson?.uuid !== undefined) {
    let groups;
    try {
      groups = await getGroups(eperson.uuid, event);
      isAdministrator = groups.some((group) => group.name === "Administrator");
    } catch (error) {
      console.error(error);
      isAdministrator = false;
    }
  }

  return {
    currentUser:
      eperson === null
        ? undefined
        : {
            authStatus,
            isAdministrator,
            id: eperson.uuid,
            uuid: eperson.uuid,
            email: eperson.email,
          },
    collections,
    notable: { collections: { journals, portals } },
  };
}

async function getAppContextInServer(): Promise<AppContext> {
  const event = useRequestEvent();

  if (event === undefined) {
    throw new Error("Cannot get app context without an active server request");
  }

  let appContextPromise = event.context[APP_CONTEXT_CACHE_KEY] as Promise<AppContext> | undefined;

  if (!appContextPromise) {
    appContextPromise = fetchAppContext();
    event.context[APP_CONTEXT_CACHE_KEY] = appContextPromise;
  }

  try {
    return await appContextPromise;
  } catch (error) {
    // check cache again to prevent race conditions in concurrent promises
    if (event.context[APP_CONTEXT_CACHE_KEY] === appContextPromise) {
      delete event.context[APP_CONTEXT_CACHE_KEY];
    }

    throw error;
  }
}

async function getAppContextInClient() {
  if (!clientCache) {
    throw new Error("App context cache has not been initialized");
  }

  return clientCache;
}

/**
 * Gets the application context, reusing the same instance throughout a server
 * request. In the browser, returns the context received from the server.
 */
export async function getAppContext(): Promise<AppContext> {
  return import.meta.server
    ? await getAppContextInServer()
    : await getAppContextInClient();
}

/**
 * INTERNAL: used by the app-context plugin to initialize or refresh the client
 * cache. Do not use it otherwise.
 */
export function _setAppContextCache(appContext: AppContext): void {
  clientCache = appContext;
}
