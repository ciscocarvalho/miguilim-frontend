export type DSpaceAuthStatus = {
  okay: boolean;
  authenticated: boolean;
  type: "status";
  _links?: {
    eperson?: {
      href: string;
    };
  };
  _embedded?: {
    eperson: {
      uuid: string;
      email: string;
      [key: string]: unknown;
    } | null;
    specialGroups?: {
      _embedded?: {
        specialGroups?: unknown[];
      };
    };
  };
};
