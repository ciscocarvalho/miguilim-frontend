import type { RouteLocationRaw } from 'vue-router'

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

