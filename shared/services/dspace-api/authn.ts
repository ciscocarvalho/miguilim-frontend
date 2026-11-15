import { createError, deleteCookie, getCookie, setCookie } from "h3";
import type { H3Event } from "h3";
import { getAppConfig } from "~~/shared/config";
import { ACCESS_TOKEN_COOKIE } from "~~/shared/constants";
import type { DSpaceAuthStatus } from "~~/shared/services/dspace-api/authn.types";

async function getCsrfToken(event: H3Event | null): Promise<string> {
  const { backendUrl } = await getAppConfig(event);
  const response = await fetch(`${backendUrl}/api/security/csrf`);

  const csrfToken = response.headers.get("DSPACE-XSRF-TOKEN");

  if (!response.ok) {
    throw createError({
      statusCode: response.status,
      statusMessage: `Failed to get CSRF token: ${response.status}`,
    });
  }

  if (csrfToken === null) {
    throw createError({
      statusCode: 502,
      statusMessage: "DSpace did not return a CSRF token",
    });
  }

  return csrfToken;
}

type LoginOpts = {
  event: H3Event | null;
  user: string;
  password: string;
};

export async function login({ event, user, password }: LoginOpts): Promise<void> {
  if (event === null) {
    if (import.meta.nitro === true) {
      throw new Error('login() requires an H3Event when running in Nitro');
    }

    return await $fetch("/api/authn/login", {
      method: 'POST',
      body: { user, password },
    });
  }

  const { backendUrl } = await getAppConfig(event);
  const csrfToken = await getCsrfToken(event);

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
    throw createError({
      statusCode: response.status,
      statusMessage: `Login failed: ${response.status}`,
    });
  }

  const authorization = response.headers.get("Authorization");

  if (!authorization?.startsWith("Bearer ")) {
    throw createError({
      statusCode: 502,
      statusMessage: "Login succeeded but no JWT was returned",
    });
  }

  const accessToken = authorization.substring("Bearer ".length);

  setCookie(event, ACCESS_TOKEN_COOKIE, accessToken, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: !import.meta.dev,
  });
}

export async function refreshAuthentication(event: H3Event): Promise<void> {
  const accessToken = getCookie(event, ACCESS_TOKEN_COOKIE);

  if (accessToken === undefined) {
    throw createError({
      statusCode: 401,
      statusMessage: "Cannot refresh authentication without a JWT",
    });
  }

  const authStatus = await getAuthStatus(event);

  if (!authStatus.authenticated) {
    throw createError({
      statusCode: 401,
      statusMessage: "Access token is invalid or expired",
    });
  }

  const { backendUrl } = await getAppConfig(event);
  const csrfToken = await getCsrfToken(event);

  const response = await fetch(`${backendUrl}/api/authn/login`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "X-XSRF-TOKEN": csrfToken,
      Cookie: `DSPACE-XSRF-COOKIE=${csrfToken}`,
    },
  });

  if (!response.ok) {
    throw createError({
      statusCode: response.status,
      statusMessage: `Authentication refresh failed: ${response.status}`,
    });
  }

  const authorization = response.headers.get("Authorization");

  if (!authorization?.startsWith("Bearer ")) {
    throw createError({
      statusCode: 502,
      statusMessage: "Authentication refresh succeeded but no JWT was returned",
    });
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

  const { backendUrl } = await getAppConfig(event);
  const csrfToken = await getCsrfToken(event);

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
    throw createError({
      statusCode: response.status,
      statusMessage: `Logout failed: ${response.status}`
    });
  }
}

export async function getAuthStatus(event: H3Event): Promise<DSpaceAuthStatus> {
  const accessToken = getCookie(event, ACCESS_TOKEN_COOKIE);
  const { backendUrl } = await getAppConfig(event);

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
    throw createError({
      statusCode: response.status,
      statusMessage: `Failed to get authentication status: ${response.status}`
    });
  }

  return (await response.json()) as DSpaceAuthStatus;
}
