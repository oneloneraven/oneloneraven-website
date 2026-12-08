import { withErrorBoundary } from "./lib/log.js";

/**
 * @typedef {{ ASSETS: { fetch: (request: Request) => Promise<Response> }, APP_ENV: string, RELEASE_VERSION?: string } & import("./lib/log.js").LogEnv} Env
 */

/** @param {URL} url */
export function routeOf({ pathname }) {
  return pathname === "/api/health" ? pathname : "other";
}

/**
 * @param {Request} request
 * @param {Env} env
 * @returns {Promise<Response>}
 */
async function handle(request, env) {
  const { pathname } = new URL(request.url);
  if (pathname === "/api/health") {
    return Response.json(
      { ok: true, environment: env.APP_ENV, version: env.RELEASE_VERSION ?? "unreleased" },
      {
        headers: {
          "Cache-Control": "no-store",
          "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
        },
      },
    );
  }
  return env.ASSETS.fetch(request);
}

export default {
  fetch: withErrorBoundary(handle, routeOf),
};
