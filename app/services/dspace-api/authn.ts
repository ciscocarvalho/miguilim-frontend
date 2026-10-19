import { deleteCookie, getCookie, setCookie } from "h3";
import type { H3Event } from "h3";
import { getAppConfig } from "~/config";
import type { DSpaceAuthStatus } from "~/services/dspace-api/authn.types";

const ACCESS_TOKEN_COOKIE = "dspace-access-token";

async function getCsrfToken(): Promise<string> {
  const { backendUrl } = await getAppConfig();
  const response = await fetch(`${backendUrl}/api/security/csrf`);

  const csrfToken = response.headers.get("DSPACE-XSRF-TOKEN");

  if (!response.ok || csrfToken === null) {
    throw new Error(`Failed to get CSRF token: ${response.status}`);
  }

  return csrfToken;
}

export async function login(event: H3Event, user: string, password: string): Promise<void> {
  const { backendUrl } = await getAppConfig();
  const csrfToken = await getCsrfToken();

  const response = await fetch(`${backendUrl}/api/authn/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "X-XSRF-TOKEN": csrfToken,
      Cookie: `DSPACE-XSRF-COOKIE=${csrfToken}`,
    },
    body: new URLSearchParams({ user, password }),
  });

  if (!response.ok) {
    throw new Error(`Login failed: ${response.status}`);
  }

  const authorization = response.headers.get("Authorization");

  if (!authorization?.startsWith("Bearer ")) {
    throw new Error("Login succeeded but no JWT was returned");
  }

  const accessToken = authorization.substring("Bearer ".length);

  setCookie(event, ACCESS_TOKEN_COOKIE, accessToken, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    // TODO: verify this
    secure: !import.meta.dev,
  });
}

export async function refreshAuthentication(event: H3Event): Promise<void> {
  const accessToken = getCookie(event, ACCESS_TOKEN_COOKIE);

  if (accessToken === undefined) {
    throw new Error("Cannot refresh authentication without a JWT");
  }

  const { backendUrl } = await getAppConfig();
  const csrfToken = await getCsrfToken();

  const response = await fetch(`${backendUrl}/api/authn/login`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "X-XSRF-TOKEN": csrfToken,
      Cookie: `DSPACE-XSRF-COOKIE=${csrfToken}`,
    },
  });

  if (!response.ok) {
    deleteCookie(event, ACCESS_TOKEN_COOKIE, { path: "/" });
    throw new Error(`Authentication refresh failed: ${response.status}`);
  }

  const authorization = response.headers.get("Authorization");

  if (!authorization?.startsWith("Bearer ")) {
    deleteCookie(event, ACCESS_TOKEN_COOKIE, { path: "/" });
    throw new Error("Authentication refresh succeeded but no JWT was returned");
  }

  const newAccessToken = authorization.substring("Bearer ".length);

  setCookie(event, ACCESS_TOKEN_COOKIE, newAccessToken, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: !import.meta.dev,
  });
}

export async function logout(event: H3Event): Promise<void> {
  const accessToken = getCookie(event, ACCESS_TOKEN_COOKIE);

  if (accessToken === undefined) {
    return;
  }

  const { backendUrl } = await getAppConfig();
  const csrfToken = await getCsrfToken();

  const response = await fetch(`${backendUrl}/api/authn/logout`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "X-XSRF-TOKEN": csrfToken,
      Cookie: `DSPACE-XSRF-COOKIE=${csrfToken}`,
    },
  });

  deleteCookie(event, ACCESS_TOKEN_COOKIE, { path: "/" });

  if (!response.ok) {
    throw new Error(`Logout failed: ${response.status}`);
  }
}

export async function getAuthStatus(event: H3Event): Promise<DSpaceAuthStatus> {
  const accessToken = getCookie(event, ACCESS_TOKEN_COOKIE);
  const { backendUrl } = await getAppConfig();

  const headers: HeadersInit = {};

  if (accessToken !== undefined) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  // Without `?embed=eperson` the response body may NOT provide eperson details
  // even though the documentation says it does.
  const response = await fetch(
    `${backendUrl}/api/authn/status?embed=eperson&embed=specialGroups`,
    {
      headers,
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to get authentication status: ${response.status}`);
  }

  return (await response.json()) as DSpaceAuthStatus;
}
