import type { RouteLocationRaw } from 'vue-router'

export type MockAppState = {
  authStatus: {
    authenticated: boolean;
  };
  user: {
    email: string;
    isAdministrator: boolean;
  } | undefined;
}

export type NavItem =
  | {
      type: 'menu';
      key: string;
      items: ({
        type: 'link';
        key: string;
        to: RouteLocationRaw;
      } | {
        type: 'separator';
      } | {
        type: 'header';
        key: string;
      })[];
    }
  | {
      type: 'link';
      key: string;
      to: RouteLocationRaw;
    }

